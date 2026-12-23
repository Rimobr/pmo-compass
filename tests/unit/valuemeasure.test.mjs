import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../../PMO_Compass_v2.html', import.meta.url), 'utf8');
const ValueMeasure = new Function(html.match(/<script data-module="services\/value-measure">([\s\S]*?)<\/script>/)[1] + '\nreturn ValueMeasure;')();
const today = '2026-12-22';
const ago = n => { const d = new Date(today + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() - n); return d.toISOString().slice(0, 10); };
const cols = [{ label: 'A fazer' }, { label: 'Em andamento' }, { label: 'Concluído' }];
const card = (doneAgo, lead, back) => ({ kind: 'historia', status: 'done', doneOn: ago(doneAgo), createdOn: ago(doneAgo + lead), history: back ? [{ field: 'Situação', from: 'Concluído', to: 'Em andamento' }] : [] });
const by = (r, k) => r.rows.find(x => x.key === k);

test('compara os dois períodos e diz o que melhorou e o que piorou', () => {
  const r = ValueMeasure.compute({ today, projects: [{ name: 'P', cols,
    items: [card(10, 4), card(20, 6), card(30, 5, true), card(40, 5), card(100, 2), card(110, 2), card(120, 2), card(200, 1), { kind: 'epico', status: 'done', doneOn: ago(5) }],
    impediments: [1, 2, 3].map(n => ({ status: 'resolvido', createdOn: ago(n + 2), resolvedOn: ago(n) })), risks: [{ status: 'encerrado', closedOn: ago(3) }, { status: 'aberto', closedOn: '' }] }] });
  assert.deepEqual([by(r, 'done').before, by(r, 'done').now, by(r, 'done').verdict], [3, 4, 'melhorou']);
  assert.deepEqual([by(r, 'lead').before, by(r, 'lead').now, by(r, 'lead').verdict], [2, 5, 'piorou']);
  assert.deepEqual([by(r, 'rework').before, by(r, 'rework').now, by(r, 'rework').verdict], [0, 25, 'piorou']);
  assert.deepEqual([by(r, 'imp').now, by(r, 'imp').before, by(r, 'imp').verdict], [2, null, 'sem']);
  assert.equal(by(r, 'risk').now, 1);
  assert.equal(by(r, 'done').projects[0].name, 'P');
});

test('sem dados não vira zero nem melhora', () => {
  const r = ValueMeasure.compute({ today, projects: [] });
  assert.ok(r.rows.every(x => x.now === null && x.before === null && x.verdict === 'sem'));
});
