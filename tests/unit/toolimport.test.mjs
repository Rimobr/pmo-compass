import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../../PMO_Compass_v2.html', import.meta.url), 'utf8');
const code = n => html.match(new RegExp('<script data-module="' + n + '">([\\s\\S]*?)<\\/script>'))[1];
const { SheetImport, ToolImport } = new Function(code('services/sheet-import') + code('services/tool-import') + '\nreturn { SheetImport, ToolImport };')();
const build = c => SheetImport.build(c.target, c.matrix.slice(1), SheetImport.autoMap(c.matrix[0], c.target), { today: '2026-12-22', existingTitles: [], existingItems: [], sprints: [{ id: 'S2', name: 'Sprint 2' }] }, 1);

test('Jira: CSV em inglês vira backlog com situação, sprint mais recente, pontos, prioridade e pai do bug', () => {
  const c = ToolImport.fromTable([
    ['Summary', 'Issue key', 'Issue id', 'Issue Type', 'Status', 'Priority', 'Assignee', 'Sprint', 'Sprint', 'Custom field (Story Points)', 'Parent id', 'Description'],
    ['Login', 'AB-1', '1001', 'Story', 'In Progress', 'High', 'Ana', 'Sprint 1', 'Sprint 2', '5', '', 'Entrar'],
    ['Erro no login', 'AB-2', '1002', 'Bug', 'Ready for QA', 'Highest', 'Bia', '', '', '', '1001', ''],
    ['Falha solta', 'AB-3', '1003', 'Bug', 'Blocked', 'Low', '', '', '', '', '', ''],
  ]);
  assert.equal(c.source, 'Jira');
  const r = build(c), by = t => r.rows.find(x => x.title === t);
  assert.deepEqual(r.errors, []);
  assert.deepEqual([by('Login').status, by('Login').sprintId, by('Login').points, by('Login').priority], ['doing', 'S2', 5, 2]);
  assert.equal(by('Erro no login').status, 'review');
  assert.equal(by('Erro no login').parentTitle, 'Login');
  assert.equal(by('Falha solta').parentTitle, ToolImport.ORPHANS);
  assert.ok(c.notes.some(n => n.includes('Blocked')) && c.notes.some(n => n.includes('sem item pai')));
});

test('Azure DevOps: título em árvore, e-mail removido do responsável, sprint do caminho e HTML limpo', () => {
  const c = ToolImport.fromTable([
    ['ID', 'Work Item Type', 'Title 1', 'Title 2', 'State', 'Assigned To', 'Iteration Path', 'Parent', 'Priority', 'Description'],
    ['1', 'Epic', 'Portal', '', 'Active', '', 'Projeto', '', '1', ''],
    ['2', 'Product Backlog Item', '', 'Cadastro', 'Committed', 'Ana Souza <ana@x.com>', 'Projeto\\Sprint 2', '1', '2', '<div>Um &amp; dois</div>'],
  ]);
  assert.equal(c.source, 'Azure DevOps');
  const r = build(c), x = r.rows.find(y => y.title === 'Cadastro');
  assert.deepEqual([x.assignee, x.sprintId, x.status, x.kind, x.description], ['Ana Souza', 'S2', 'doing', 'historia', 'Um & dois']);
  assert.equal(r.rows.find(y => y.title === 'Portal').sprintId, '');
});

test('Trello: JSON do quadro, sem os arquivados, etiqueta de bug e membro como responsável', () => {
  const c = ToolImport.fromTrello(JSON.stringify({
    lists: [{ id: 'a', name: 'Fazendo' }, { id: 'z', name: 'Velhos', closed: true }],
    members: [{ id: 'm', fullName: 'Ana' }, { id: 'n', fullName: 'Bia' }],
    cards: [{ id: '1', name: 'Tela', idList: 'a', idMembers: ['m', 'n'], labels: [] }, { id: '2', name: 'Quebrou', idList: 'a', labels: [{ name: 'Bug' }] }, { id: '3', name: 'Antigo', idList: 'z' }, { id: '4', name: 'Some', idList: 'a', closed: true }],
  }));
  const r = build(c);
  assert.deepEqual(r.errors, []);
  assert.deepEqual(r.rows.map(x => x.title).sort(), ['Bugs importados sem item pai', 'Quebrou', 'Tela']);
  assert.deepEqual([r.rows.find(x => x.title === 'Tela').assignee, r.rows.find(x => x.title === 'Tela').status], ['Ana', 'doing']);
  assert.ok(c.notes.some(n => n.startsWith('2 card(s) arquivado')));
  assert.equal(ToolImport.fromTrello('{"a":1}'), null);
  assert.equal(ToolImport.fromTrello('não é json'), null);
});

test('MS Project: XML vira cronograma com níveis, predecessoras e recursos; linha-resumo e linha de base não entram', () => {
  const xml = '<?xml version="1.0"?><Project><Tasks>'
    + '<Task><UID>0</UID><Name>Projeto</Name><OutlineLevel>0</OutlineLevel></Task>'
    + '<Task><UID>1</UID><Name>Fase &amp; Plano</Name><OutlineLevel>1</OutlineLevel><Start>2026-11-02T08:00:00</Start><Finish>2026-11-13T17:00:00</Finish><PercentComplete>50</PercentComplete></Task>'
    + '<Task><UID>2</UID><Name>Levantar</Name><OutlineLevel>2</OutlineLevel><Baseline><Start>2020-01-01T08:00:00</Start></Baseline><Start>2026-11-02T08:00:00</Start><Finish>2026-11-06T17:00:00</Finish></Task>'
    + '<Task><UID>3</UID><Name>Aprovar</Name><OutlineLevel>2</OutlineLevel><Start>2026-11-09T08:00:00</Start><Finish>2026-11-13T17:00:00</Finish><PredecessorLink><PredecessorUID>2</PredecessorUID></PredecessorLink></Task>'
    + '</Tasks><Resources><Resource><UID>7</UID><Name>Ana</Name></Resource></Resources><Assignments><Assignment><TaskUID>2</TaskUID><ResourceUID>7</ResourceUID></Assignment></Assignments></Project>';
  const c = ToolImport.fromProjectXml(xml);
  assert.equal(c.target, 'wbs');
  assert.deepEqual(c.matrix[2], ['2', 'Levantar', '2026-11-02', '2026-11-06', '0', 2, '', 'Ana']);
  const r = build(c);
  assert.deepEqual(r.errors, []);
  assert.equal(r.rows.length, 1);
  assert.equal(r.rows[0].label, 'Fase & Plano');
  assert.equal(r.rows[0].children.length, 2);
  assert.equal(ToolImport.fromProjectXml('<a/>'), null);
});

test('planilha comum não é confundida com exportação de ferramenta', () => {
  for(const t of Object.keys(SheetImport.MODELS)) assert.equal(ToolImport.detect(SheetImport.MODELS[t].headers), '', t);
  assert.equal(ToolImport.fromTable([['Item', 'Situação'], ['x', 'A fazer']]), null);
});

test('célula com nome interno do JavaScript não vira valor; XML malformado não trava', () => {
  const m = [['Item', 'Tipo', 'Situação'], ['abc', 'constructor', 'constructor']];
  const r = build({ target: 'backlog', matrix: m });
  assert.deepEqual([r.rows[0].kind, r.rows[0].status], ['historia', 'todo']);
  const t0 = Date.now();
  ToolImport.fromProjectXml('<Project><Tasks>' + '<Task>'.repeat(60000) + '</Tasks></Project>');
  assert.ok(Date.now() - t0 < 1000, 'leitura linear');
});
