// Link de status para quem não tem conta: o que PODE sair. Lista de permissão: só o que está aqui é devolvido
// (nunca valores em R$, nomes de pessoas, equipe nem identificadores internos).
import { loadFacts } from './store.mjs';
import { redactPii, truncate } from './util.mjs';

export const TOKEN_RE = /^[A-Za-z0-9_-]{43}$/; // 32 bytes em base64url

export async function sha256Hex(text) {
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(d)].map(b => b.toString(16).padStart(2, '0')).join('');
}

const clean = (s, n = 120) => truncate(redactPii(String(s || '')).replace(/\s+/g, ' ').trim(), n);

// Andamento pelos cards do quadro, para projeto que não usa cronograma. "Atrasado" é o mesmo critério do app:
// card aberto numa sprint cujo prazo já passou. Sem cards, devolve null (a página diz "sem dados").
export function cardProgress(cards, sprints, asOf) {
  const list = (cards || []).filter(c => c.kind !== 'epico');
  if (!list.length) return null;
  // O quadro aceita colunas próprias: só "a fazer", "em revisão" e "concluído" têm nome fixo; o resto é trabalho em andamento
  // (mesmo critério do banco em my_workload). Assim a soma das situações sempre bate com o total.
  const n = st => list.filter(c => c.status === st).length, done = n('done');
  const byId = new Map((sprints || []).map(s => [s.id, s]));
  const days = end => Math.round((Date.parse(asOf) - Date.parse(end)) / 86400000);
  const late = list.filter(c => c.status !== 'done' && byId.has(c.sprint_id) && byId.get(c.sprint_id).end_on < asOf)
    .map(c => ({ label: c.title, daysLate: days(byId.get(c.sprint_id).end_on) })).sort((a, b) => b.daysLate - a.daysLate);
  const active = (sprints || []).find(s => s.state === 'ativa') || null;
  return { total: list.length, done, donePct: Math.round(done / list.length * 100), doing: list.length - done - n('review') - n('todo'), review: n('review'), todo: n('todo'), lateCount: late.length, late: late.slice(0, 5), sprint: active ? { name: active.name, end: active.end_on } : null };
}

export function publicView(f, sections = {}, note = '', cards = null) {
  const s = f.schedule, out = {
    project: { name: clean(f.project.name, 80), client: clean(f.project.client, 80) },
    asOf: f.asOf,
    farol: f.farol.color || null,
    note: clean(note, 600),
    schedule: { moduleCount: s.moduleCount, doneCount: s.doneCount, avgPct: s.avgPct, delayedCount: s.delayedCount },
  };
  if (!s.moduleCount && cards) {
    const { late, sprint, ...totals } = cards;
    out.cards = totals;
    if (sections.deliveries === true) {
      out.cards.late = late.map(c => ({ label: clean(c.label), daysLate: c.daysLate }));
      out.cards.sprint = sprint ? { name: clean(sprint.name, 80), end: sprint.end } : null;
    }
    // Atraso é motivo de atenção; sem atraso NÃO se conclui "verde" só pelos cards.
    if (!out.farol && totals.lateCount) out.farol = 'amarelo';
  }
  if (sections.deliveries === true && s.moduleCount) {
    out.schedule.delayed = s.delayed.map(d => ({ label: clean(d.label), daysLate: d.daysLate }));
    out.schedule.next = s.next.map(n => ({ label: clean(n.label), end: n.end }));
  }
  if (sections.budget === true) {
    const b = f.budget;
    out.budget = b.hasBudget ? { consumoPct: b.consumoPct, eacPct: b.eacPctOfBac, spi: b.spi, cpi: b.cpi } : null;
  }
  if (sections.risks === true) out.risks = { openCount: f.risks.openCount, byLevel: f.risks.byLevel, top: f.risks.top.map(r => ({ title: clean(r.title), level: r.level })) };
  if (sections.decisions === true) out.decisions = { count: f.decisions.pendingCriticalCount, titles: f.decisions.pendingCritical.map(t => clean(t)) };
  return out;
}

// Devolve { status, body }. Link inexistente, vencido ou revogado respondem igual (não se revela qual).
// O banco devolve no máximo 1.000 linhas por vez: lê em páginas para a contagem não sair parcial
async function allRows(db, table, cols, projectId, size = 1000) {
  const out = [];
  for (let from = 0; from < 50 * size; from += size) {
    const { data, error } = await db.from(table).select(cols).eq('project_id', projectId).order('id').range(from, from + size - 1);
    if (error) throw new Error(error.message);
    out.push(...(data || []));
    if (!data || data.length < size) break;
  }
  return out;
}

export async function viewByToken(db, token, now = new Date()) {
  const gone = { status: 404, body: { error: 'Este link não existe mais ou venceu. Peça um novo a quem o enviou.' } };
  if (!TOKEN_RE.test(String(token || ''))) return gone;
  const { data: link, error } = await db.from('status_links')
    .select('id,project_id,note,sections,expires_at,revoked_at,views').eq('token_hash', await sha256Hex(token)).maybeSingle();
  if (error) throw new Error(error.message);
  if (!link || link.revoked_at || new Date(link.expires_at) <= now) return gone;
  const [f] = await loadFacts(db, [link.project_id], now);
  if (!f) return gone;
  let cards = null;
  if (!f.schedule.moduleCount) {
    const [items, sprints] = await Promise.all([
      allRows(db, 'backlog_items', 'title,status,sprint_id,kind', link.project_id),
      allRows(db, 'sprints', 'id,name,end_on,state', link.project_id),
    ]);
    cards = cardProgress(items, sprints, f.asOf);
  }
  await db.from('status_links').update({ views: (link.views || 0) + 1, last_viewed_at: now.toISOString() }).eq('id', link.id);
  return { status: 200, body: { ok: true, expiresAt: link.expires_at, view: publicView(f, link.sections || {}, link.note, cards) } };
}
