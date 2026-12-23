import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { URL_RE, clean, payload, send, eventLine } from '../../supabase/functions/_shared/chat.mjs';

const slack = 'https://hooks.slack.com/services/T000/B000/abcDEF';
const teams = 'https://prod-12.brazilsouth.logic.azure.com:443/workflows/abc/triggers/manual/paths/invoke?api-version=2016-06-01&sig=x';

test('só aceita endereços do Slack e do Teams (nada de rede interna)', () => {
  assert.ok(URL_RE.slack.test(slack));
  assert.ok(URL_RE.teams.test(teams));
  for (const u of ['http://hooks.slack.com/services/a', 'https://hooks.slack.com.evil.com/services/a', 'https://localhost/services/a', 'https://169.254.169.254/x', 'https://evil.com/?u=.logic.azure.com/', 'https://logic.azure.com.evil.com/x'])
    assert.ok(!URL_RE.slack.test(u) && !URL_RE.teams.test(u), u);
});

test('mensagem sem valores em R$, sem e-mail e sem menção ou link forjado', () => {
  assert.equal(clean('custo R$ 1.234,50 com ana@x.com'), 'custo R$ ••• com [E-MAIL REDACTADO]');
  assert.equal(payload('slack', '<!channel> a & b').text, '&lt;!channel&gt; a &amp; b');
  const card = payload('teams', 'x [clique](http://evil)\ny').attachments[0].content.body;
  assert.equal(card.length, 2);
  assert.ok(!card[0].text.includes('['));
  assert.match(eventLine('Risco crítico', 'Portal', 'atraso'), /Risco crítico — Portal: atraso/);
});

test('falha de envio devolve motivo sem revelar o endereço', async () => {
  assert.equal(await send('slack', slack, 'x', async () => ({ ok: true })), '');
  assert.equal(await send('slack', slack, 'x', async () => ({ ok: false, status: 404 })), 'O canal respondeu 404.');
  const e = await send('slack', slack, 'x', async () => { throw new Error('falha em ' + slack); });
  assert.ok(e && !e.includes('hooks.slack'));
  assert.equal(await send('slack', 'https://evil.com', 'x', async () => { throw new Error('não deveria chamar'); }), 'Endereço do canal inválido.');
});

test('banco: endereço fora do alcance do cliente e funções só para administrador', () => {
  const sql = readFileSync(new URL('../../supabase/migrations/20261222200000_chat_channels.sql', import.meta.url), 'utf8');
  assert.match(sql, /revoke all on public\.chat_channels from anon, authenticated/);
  assert.ok(!/grant\s+(select|insert|update|delete|all)[^;]*chat_(channels|outbox)/i.test(sql));
  assert.equal((sql.match(/current_role\(\), ''\) (<>|=) 'admin'/g) || []).length, 3);
  const list = sql.slice(sql.indexOf('function public.chat_channel_list'), sql.indexOf('revoke all on function public.chat_channel_save'));
  assert.ok(!/\burl\b/.test(list), 'a listagem não devolve o endereço');
});
