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

export function publicView(f, sections = {}, note = '') {
  const s = f.schedule, out = {
    project: { name: clean(f.project.name, 80), client: clean(f.project.client, 80) },
    asOf: f.asOf,
    farol: f.farol.color || null,
    note: clean(note, 600),
    schedule: { moduleCount: s.moduleCount, doneCount: s.doneCount, avgPct: s.avgPct, delayedCount: s.delayedCount },
  };
  if (sections.deliveries === true) {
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
export async function viewByToken(db, token, now = new Date()) {
  const gone = { status: 404, body: { error: 'Este link não existe mais ou venceu. Peça um novo a quem o enviou.' } };
  if (!TOKEN_RE.test(String(token || ''))) return gone;
  const { data: link, error } = await db.from('status_links')
    .select('id,project_id,note,sections,expires_at,revoked_at,views').eq('token_hash', await sha256Hex(token)).maybeSingle();
  if (error) throw new Error(error.message);
  if (!link || link.revoked_at || new Date(link.expires_at) <= now) return gone;
  const [f] = await loadFacts(db, [link.project_id], now);
  if (!f) return gone;
  await db.from('status_links').update({ views: (link.views || 0) + 1, last_viewed_at: now.toISOString() }).eq('id', link.id);
  return { status: 200, body: { ok: true, expiresAt: link.expires_at, view: publicView(f, link.sections || {}, link.note) } };
}
