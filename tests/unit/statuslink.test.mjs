import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { publicView, cardProgress, viewByToken, sha256Hex, TOKEN_RE } from '../../supabase/functions/_shared/statusview.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const NOW = new Date('2026-12-22T12:00:00Z');
const TOKEN = 'a'.repeat(43);

const facts = {
  project: { id: 'p1', name: 'Portal', client: 'Acme' }, asOf: '2026-12-22', farol: { color: 'vermelho' },
  schedule: { moduleCount: 2, doneCount: 1, avgPct: 60, delayedCount: 1, delayed: [{ label: 'Falar com maria@x.com', daysLate: 3 }], next: [] },
  budget: { hasBudget: true, consumoPct: 40, eacPctOfBac: 110, spi: 0.8, cpi: 0.9, amounts: { bac: 987654, ac: 1, eac: 2, reserveInitial: 3 } },
  decisions: { pendingCritical: ['Trocar fornecedor'], pendingCriticalCount: 1 },
  risks: { openCount: 1, byLevel: {}, top: [{ title: 'Atraso', level: 'alto', score: 12, owner: 'Fulano de Tal' }] },
  scope: { openCount: 1, costImpact: 555 }, team: { size: 9 },
};

test('sem marcar nada, sai só farol, avanço e recado', () => {
  const v = publicView(facts, {}, 'Em correção');
  assert.deepEqual(Object.keys(v).sort(), ['asOf', 'farol', 'note', 'project', 'schedule']);
  assert.equal(v.schedule.delayed, undefined);
});

test('com tudo marcado nunca saem valores em R$, donos, equipe nem id; e-mail é mascarado', () => {
  const txt = JSON.stringify(publicView(facts, { deliveries: true, budget: true, risks: true, decisions: true }, ''));
  for (const bad of ['987654', '555', 'Fulano', 'amounts', 'owner', '"id"', 'maria@x.com']) assert.ok(!txt.includes(bad), bad);
  assert.match(txt, /consumoPct/);
});

test('sem cronograma: usa os cards, nunca diz "nenhuma entrega atrasada" nem pinta de verde', () => {
  const vazio = { ...facts, farol: { color: null }, schedule: { moduleCount: 0, doneCount: 0, avgPct: null, delayedCount: 0, delayed: [], next: [] } };
  const semNada = publicView(vazio, { deliveries: true });
  assert.equal(semNada.schedule.delayed, undefined);
  assert.equal(semNada.cards, undefined);
  assert.equal(semNada.farol, null);
  const sprints = [{ id: 's1', name: 'Sprint 1', end_on: '2026-12-12', state: 'ativa' }];
  const cards = cardProgress([{ title: 'Falar com ana@x.com', status: 'doing', sprint_id: 's1', kind: 'historia' }, { title: 'B', status: 'done', sprint_id: 's1', kind: 'tarefa' }, { title: 'Épico', status: 'todo', kind: 'epico' }], sprints, '2026-12-22');
  assert.equal(cards.total, 2);
  assert.equal(cards.donePct, 50);
  assert.equal(cards.late[0].daysLate, 10);
  const v = publicView(vazio, { deliveries: true }, '', cards);
  assert.equal(v.farol, 'amarelo');
  assert.ok(!JSON.stringify(v).includes('ana@x.com'));
  assert.equal(publicView(vazio, {}, '', cards).cards.late, undefined);
  const emDia = publicView(vazio, {}, '', cardProgress([{ title: 'A', status: 'done' }], [], '2026-12-22'));
  assert.equal(emDia.farol, null);
  assert.equal(cardProgress([], sprints, '2026-12-22'), null);
});

test('coluna personalizada do quadro conta como em andamento e a soma bate com o total', () => {
  const c = cardProgress([{ status: 'x1' }, { status: 'x1' }, { status: 'todo' }, { status: 'review' }, { status: 'done' }, { status: 'doing' }], [], '2026-12-22');
  assert.equal(c.doing, 3);
  assert.equal(c.doing + c.review + c.todo + c.done, c.total);
});

function fakeDb(link) {
  const updates = [];
  const q = (table) => {
    const o = {
      select: () => o, eq: (c, v) => { o.f = [c, v]; return o; }, in: () => o, order: () => o, range: () => o, limit: () => o,
      maybeSingle: async () => ({ data: link && o.f[1] === link.token_hash ? link : null, error: null }),
      update: (row) => { updates.push(row); return o; },
      then: (ok) => Promise.resolve({ data: table === 'projects' ? [{ id: 'p1', name: 'Portal' }] : [], error: null }).then(ok),
    };
    return o;
  };
  return { from: q, updates };
}

test('link válido abre e conta o acesso; vencido, revogado, desconhecido e malformado respondem igual', async () => {
  const base = { id: 'l1', project_id: 'p1', note: '', sections: {}, views: 2, revoked_at: null, expires_at: '2027-01-01T00:00:00Z', token_hash: await sha256Hex(TOKEN) };
  const db = fakeDb(base);
  const ok = await viewByToken(db, TOKEN, NOW);
  assert.equal(ok.status, 200);
  assert.equal(db.updates[0].views, 3);
  const bad = [
    await viewByToken(fakeDb({ ...base, expires_at: '2026-01-01T00:00:00Z' }), TOKEN, NOW),
    await viewByToken(fakeDb({ ...base, revoked_at: '2026-12-01T00:00:00Z' }), TOKEN, NOW),
    await viewByToken(fakeDb(null), TOKEN, NOW),
    await viewByToken(fakeDb(base), 'curto', NOW),
  ];
  bad.forEach(r => { assert.equal(r.status, 404); assert.deepEqual(r.body, bad[0].body); });
});

test('o token do app cabe na regra do servidor e a página usa a função e não injeta HTML', () => {
  const t = Buffer.from(new Uint8Array(32).fill(255)).toString('base64url');
  assert.match(t, TOKEN_RE);
  const page = readFileSync(join(root, 'status.html'), 'utf8');
  assert.match(page, /functions\/v1\/status-view/);
  assert.ok(!/innerHTML|insertAdjacentHTML|document\.write/.test(page));
});

test('o banco não dá nada ao anônimo e só permite alterar a revogação', () => {
  const sql = readFileSync(join(root, 'supabase/migrations/20261222120000_status_links.sql'), 'utf8');
  assert.match(sql, /revoke all on public\.status_links from anon, authenticated/);
  assert.match(sql, /grant update \(revoked_at\)/);
  assert.match(sql, /with check \(revoked_at is not null\)/);
  assert.ok(!/to anon/.test(sql));
});
