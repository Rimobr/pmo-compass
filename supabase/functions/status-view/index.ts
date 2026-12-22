// PMO Compass — status-view
//
// Leitura do link de status por quem NÃO tem conta (cliente, diretoria). A proteção é o próprio token (32 bytes
// aleatórios; no banco só o hash), com validade, revogação e limite de chamadas. Só devolve o que publicView libera.
// Deploy: node scripts/deploy-functions.mjs status-view   (publicada sem exigir JWT)
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { viewByToken } from "../_shared/statusview.mjs";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...CORS, "Content-Type": "application/json", "Cache-Control": "no-store", "X-Robots-Tag": "noindex" } });
// Limite por origem (por instância): freia varredura e abuso.
const hits = new Map<string, number[]>();
function tooMany(ip: string): boolean {
  const now = Date.now(), list = (hits.get(ip) || []).filter((t) => now - t < 60_000);
  list.push(now); hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > 30;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return json({ error: "method not allowed" }, 405);
  if (tooMany((req.headers.get("x-forwarded-for") || "?").split(",")[0].trim())) return json({ error: "Muitas tentativas. Aguarde um minuto." }, 429);
  const raw = await req.text();
  if (raw.length > 500) return json({ error: "entrada grande demais" }, 413);
  let body: any; try { body = JSON.parse(raw); } catch { return json({ error: "JSON inválido" }, 400); }
  try {
    const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    const r = await viewByToken(db, body && body.token);
    return json(r.body, r.status);
  } catch (e) {
    console.error("status-view", (e as Error).message);
    return json({ error: "Não foi possível abrir agora. Tente novamente em alguns minutos." }, 500);
  }
});
