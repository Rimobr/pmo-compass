// PMO Compass — chat-notify
//
// Publica no Teams e no Slack. Duas entradas, e a função confere sozinha qual é (publicada sem exigir JWT):
//  - agendador (Bearer CRON_SECRET): envia os avisos pendentes e, nos dias úteis às 8h, o resumo;
//  - administrador logado: { action: 'test', kind } manda uma mensagem de teste.
// Deploy: node scripts/deploy-functions.mjs chat-notify
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { send, eventLine, digestText } from "../_shared/chat.mjs";
import { oneLineStatus } from "../_shared/facts.mjs";
import { loadFacts } from "../_shared/store.mjs";
import { saoPauloParts } from "../_shared/util.mjs";
import { isCron, json, CORS } from "../_shared/runtime.mjs";

const mark = (db: any, kind: string, error: string) =>
  db.from("chat_channels").update(error ? { last_error: error } : { last_error: null, last_ok_at: new Date().toISOString() }).eq("kind", kind);

async function deliver(db: any) {
  const { data: channels, error } = await db.from("chat_channels").select("*").eq("enabled", true);
  if (error) throw new Error(error.message);
  const byKind = new Map((channels || []).map((c: any) => [c.kind, c]));
  let sent = 0;
  const { data: queue } = await db.from("chat_outbox").select("*").is("sent_at", null).lt("attempts", 5).order("created_at").limit(20);
  const ids = [...new Set((queue || []).map((q: any) => q.project_id))];
  const { data: projects } = ids.length ? await db.from("projects").select("id,name").in("id", ids) : { data: [] };
  const names = new Map((projects || []).map((p: any) => [p.id, p.name]));
  for (const q of queue || []) {
    const c: any = byKind.get(q.kind);
    if (!c || !c.projects.includes(q.project_id)) { // canal desligado ou projeto retirado depois: descarta, para não travar a fila
      await db.from('chat_outbox').delete().eq('id', q.id);
      continue;
    }
    const err = await send(c.kind, c.url, eventLine(q.title, names.get(q.project_id) || "", q.detail));
    await db.from("chat_outbox").update(err ? { attempts: q.attempts + 1 } : { sent_at: new Date().toISOString(), attempts: q.attempts + 1 }).eq("id", q.id);
    await mark(db, c.kind, err);
    if (!err) sent++;
  }
  const t = saoPauloParts(new Date());
  const weekday = new Date(t.iso + "T12:00:00Z").getUTCDay();
  if (t.hour === 8 && weekday >= 1 && weekday <= 5) {
    for (const c of channels || []) {
      if (!c.events.includes("resumo_diario") || !c.projects.length || c.last_digest_on === t.iso) continue;
      const facts = await loadFacts(db, c.projects, new Date());
      if (!facts.length) continue;
      const err = await send(c.kind, c.url, digestText(facts.map(oneLineStatus), t.iso.split("-").reverse().join("/")));
      await mark(db, c.kind, err);
      if (!err) { await db.from("chat_channels").update({ last_digest_on: t.iso }).eq("kind", c.kind); sent++; }
    }
  }
  await db.from("chat_outbox").delete().lt("created_at", new Date(Date.now() - 30 * 86400000).toISOString());
  return sent;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return json({ error: "method not allowed" }, 405);
  const env = Deno.env;
  try {
    const db = createClient(env.get("SUPABASE_URL")!, env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    if (isCron(req, env)) return json({ sent: await deliver(db) });

    const jwt = (req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
    const { data: auth } = await db.auth.getUser(jwt);
    if (!auth?.user) return json({ error: "Entre na sua conta." }, 401);
    const { data: profile } = await db.from("profiles").select("role,active").eq("id", auth.user.id).maybeSingle();
    if (!profile || profile.role !== "admin" || profile.active === false) return json({ error: "Somente o Administrador." }, 403);
    let body: any; try { body = await req.json(); } catch { return json({ error: "JSON inválido" }, 400); }
    if (body?.action !== "test") return json({ error: "ação desconhecida" }, 400);
    const { data: c } = await db.from("chat_channels").select("kind,url").eq("kind", String(body.kind || "")).maybeSingle();
    if (!c) return json({ error: "Salve o endereço do canal antes de testar." }, 400);
    const err = await send(c.kind, c.url, "✅ PMO Compass: este canal está pronto para receber avisos.");
    await mark(db, c.kind, err);
    return err ? json({ error: err }, 502) : json({ ok: true });
  } catch (e) {
    console.error("chat-notify", (e as Error).message);
    return json({ error: "Não foi possível agora. Tente novamente." }, 500);
  }
});
