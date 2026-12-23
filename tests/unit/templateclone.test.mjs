import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../../PMO_Compass_v2.html', import.meta.url), 'utf8');
const TemplateClone = new Function(html.match(/<script data-module="services\/template-clone">([\s\S]*?)<\/script>/)[1] + '\nreturn TemplateClone;')();
let n = 0;
const src = {
  backlog: [
    { id: 'EP-007', kind: 'epico', title: 'Cadastros', rank: 1 },
    { id: 'US-010', kind: 'historia', title: 'Clientes', epicId: 'EP-007', status: 'done', assignee: 'Ana', sprintId: 'SP-1', points: 5, rank: 2, doneOn: '2026-10-01', history: [1], attachments: [1], description: 'Criar\n' + '*'.repeat(36) + '\nfeito\n' + '*'.repeat(36) },
    { id: 'BUG-1', kind: 'bug', title: 'Quebrou', parentId: 'US-010', rank: 3 },
  ],
  wbs: [{ id: 'm1', label: 'Fase 1', start: '2026-03-02', end: '2026-03-13', pct: 80, status: 'grn', responsavel: 'Ana', predecessors: [], children: [{ id: 't1', label: 'A', start: '2026-03-02', end: '2026-03-06' }, { id: 't2', label: 'B', start: '2026-03-09', end: '2026-03-13', predecessors: ['t1'] }] }],
  risks: [{ id: 'R-9', title: 'Atraso', probability: 3, impact: 4, status: 'encerrado', owner: 'Ana', mitigation: 'x' }],
};

test('copia só a estrutura, zerada e sem pessoas, e desloca o cronograma para o novo início', () => {
  const p = TemplateClone.build(src, { today: '2026-12-22', start: '2027-01-04', rid: pre => pre + (++n) });
  assert.deepEqual(p.counts, { epics: 1, items: 1, deliveries: 1, tasks: 2, risks: 1 });
  const [ep, us] = p.backlog;
  assert.deepEqual([ep.id, us.id, us.epicId], ['EP-001', 'US-001', 'EP-001']);
  assert.deepEqual([us.status, us.assignee, us.sprintId, us.doneOn, us.points, us.description], ['todo', '', '', '', 5, 'Criar']);
  assert.equal(us.history, undefined);
  assert.equal(us.attachments, undefined);
  const m = p.wbs[0];
  assert.deepEqual([m.start, m.end, m.pct, m.status, m.responsavel], ['2027-01-04', '2027-01-15', 0, 'neu', '']);
  assert.deepEqual(m.children[1].predecessors, [m.children[0].id]);
  assert.notEqual(m.id, 'm1');
  assert.deepEqual([p.risks[0].status, p.risks[0].owner, p.risks[0].id], ['aberto', '', undefined]);
});

test('origem vazia não quebra', () => {
  assert.deepEqual(TemplateClone.build({}, { today: '2026-12-22', rid: () => 'x' }).counts, { epics: 0, items: 0, deliveries: 0, tasks: 0, risks: 0 });
});
