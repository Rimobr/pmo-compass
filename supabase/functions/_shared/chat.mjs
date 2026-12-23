// Teams e Slack: o que sai para o canal e em que formato. Nada de valor em R$ nem dado pessoal.
import { redactPii, truncate } from './util.mjs';

export const URL_RE = {
  slack: /^https:\/\/hooks\.slack\.com\/services\/[A-Za-z0-9/_-]+$/,
  teams: /^https:\/\/([a-z0-9-]+\.)+(logic\.azure\.com|powerplatform\.com|webhook\.office\.com)(:443)?\/[^ "<>]*$/,
};
export const clean = (s, n = 200) => truncate(redactPii(String(s || '')).replace(/R\$\s*[\d.,]*\d(\s*(mil|milhão|milhões))?/gi, 'R$ •••').replace(/\s+/g, ' ').trim(), n);

export const eventLine = (title, projectName, detail) => `⚠️ ${clean(title, 80)} — ${clean(projectName, 80)}${detail ? ': ' + clean(detail) : ''}`;

export function digestText(lines, dateBr) {
  return [`📋 Resumo dos projetos em ${dateBr}`, ...lines.map(l => clean(l, 240))].join('\n');
}

// Texto de usuário não pode virar menção nem link no canal
export function payload(kind, text) {
  const t = truncate(String(text || ''), 3500);
  if (kind === 'slack') return { text: t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'), unfurl_links: false };
  const safe = t.replace(/\[/g, '(').replace(/\]/g, ')');
  return { type: 'message', attachments: [{ contentType: 'application/vnd.microsoft.card.adaptive', content: { $schema: 'http://adaptivecards.io/schemas/adaptive-card.json', type: 'AdaptiveCard', version: '1.4', body: safe.split('\n').map(line => ({ type: 'TextBlock', text: line, wrap: true })) } }] };
}

// Devolve '' se entregou, ou o motivo (sem o endereço, que é segredo)
export async function send(kind, url, text, fetchFn = fetch) {
  if (!URL_RE[kind] || !URL_RE[kind].test(url)) return 'Endereço do canal inválido.';
  try {
    const r = await fetchFn(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload(kind, text)), redirect: 'error', signal: AbortSignal.timeout(8000) });
    return r.ok ? '' : 'O canal respondeu ' + r.status + '.';
  } catch (e) {
    return 'Não foi possível falar com o canal.';
  }
}
