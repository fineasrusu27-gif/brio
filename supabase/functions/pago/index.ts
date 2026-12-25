// Brío Premium con Stripe. La clave STRIPE_SECRET_KEY está en los secretos de Supabase.
// Acciones: comprar, gestionar, sincro (mira en Stripe cómo va la suscripción) y baja (cancela al momento).
import Stripe from "npm:stripe@23.4.0";

const PUBLICA = "sb_publishable__qaDZ9gRuGu5Rw8HESPWng_mbm_2cQw";
const WEB = "https://brio.fineasrusu27.workers.dev";
const VIEJA = "https://fineasrusu27-gif.github.io"; // la primera dirección, mientras la gente se cambia
const PRECIO = 299; // céntimos al mes, IVA incluido
const BASE = Deno.env.get("SUPABASE_URL");
const CORS = {
  "Access-Control-Allow-Origin": WEB,
  "Vary": "Origin",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Content-Type": "application/json",
};
const responde = (estado: number, datos: unknown) => new Response(JSON.stringify(datos), { status: estado, headers: CORS });

// Tabla "premium", con la clave de servicio que Supabase da a sus funciones
type Fila = { usuario: string; cliente: string | null; suscripcion?: string | null; estado: string; hasta?: string | null; cancela?: boolean };
function servicio(): Record<string, string> {
  let k = "";
  try { k = JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") ?? "{}").default ?? ""; } catch { /* formato antiguo */ }
  k ||= Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";
  return { apikey: k, "content-type": "application/json", ...(k.startsWith("ey") ? { authorization: `Bearer ${k}` } : {}) };
}
async function lee(usuario: string): Promise<Fila | null> {
  const r = await fetch(`${BASE}/rest/v1/premium?usuario=eq.${usuario}&select=*`, { headers: servicio() });
  if (!r.ok) throw new Error("lee " + r.status);
  return (await r.json())[0] ?? null;
}
async function guarda(f: Fila) {
  const r = await fetch(`${BASE}/rest/v1/premium?on_conflict=usuario`, {
    method: "POST",
    headers: { ...servicio(), Prefer: "resolution=merge-duplicates,return=minimal" },
    body: JSON.stringify({ ...f, actualizado: new Date().toISOString() }),
  });
  await r.body?.cancel();
  if (!r.ok) throw new Error("guarda " + r.status);
}

const VIVAS = ["active", "trialing", "past_due", "unpaid", "incomplete", "paused"];
// Copia en la tabla lo que dice Stripe. Solo cuenta como pagado si la última factura está pagada
async function sincroniza(s: Stripe, usuario: string, cliente: string): Promise<Fila> {
  const l = await s.subscriptions.list({ customer: cliente, status: "all", limit: 20, expand: ["data.latest_invoice"] });
  const orden = (x: Stripe.Subscription) => { const i = VIVAS.indexOf(x.status); return i < 0 ? 99 : i; };
  const x = [...l.data].sort((a, b) => orden(a) - orden(b) || b.created - a.created)[0];
  if (!x) { const f = { usuario, cliente, suscripcion: null, estado: "ninguno", hasta: null, cancela: false }; await guarda(f); return f; }
  const fin = Math.max(...x.items.data.map((i) => i.current_period_end));
  const fac = typeof x.latest_invoice === "object" ? x.latest_invoice : null;
  const pagada = fac?.status === "paid";
  const hasta = pagada ? fin : Math.min(fin, Math.floor(Date.now() / 1000) + 86400); // cobro en marcha: un día de margen
  const f = { usuario, cliente, suscripcion: x.id, estado: x.status, hasta: new Date(hasta * 1000).toISOString(), cancela: x.cancel_at_period_end || !!x.cancel_at };
  await guarda(f);
  return f;
}
const activo = (f: Fila) => ["active", "trialing"].includes(f.estado) && !!f.hasta && Date.parse(f.hasta) > Date.now();

async function portal(s: Stripe, cliente: string, vuelta: string, idioma: "es" | "en") {
  const c = await s.billingPortal.configurations.list({ active: true, limit: 20 });
  const mia = c.data.find((x) => x.metadata?.app === "brio") ?? await s.billingPortal.configurations.create({
    metadata: { app: "brio" },
    business_profile: { headline: "Brío Premium" },
    features: {
      invoice_history: { enabled: true },
      payment_method_update: { enabled: true },
      subscription_cancel: { enabled: true, mode: "at_period_end" },
    },
  });
  return await s.billingPortal.sessions.create({ customer: cliente, configuration: mia.id, return_url: vuelta + "?premium=vuelta", locale: idioma });
}

Deno.serve(async (pet) => {
  const r = await atiende(pet);
  if (pet.headers.get("origin") === VIEJA) r.headers.set("Access-Control-Allow-Origin", VIEJA);
  return r;
});

async function atiende(pet: Request): Promise<Response> {
  if (pet.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (pet.method !== "POST") return responde(405, { error: "metodo" });
  const sesion = pet.headers.get("authorization") ?? "";
  if (!sesion.startsWith("Bearer ey")) return responde(401, { error: "sesion" });
  const clave = Deno.env.get("STRIPE_SECRET_KEY") ?? "";
  if (!clave) return responde(503, { error: "clave" });
  // Seguro: con una clave de dinero real no hace nada hasta activarlo a propósito
  if (!clave.includes("_test_") && Deno.env.get("PAGOS_REALES") !== "si") return responde(503, { error: "real" });

  let accion = "", vuelta = "", idioma: "es" | "en" = "es";
  try { const d = await pet.json(); accion = String(d.accion); vuelta = String(d.vuelta ?? ""); if (d.idioma === "en") idioma = "en"; } catch { return responde(400, { error: "datos" }); }
  if (![WEB + "/", WEB + "/prueba/", VIEJA + "/brio/", VIEJA + "/brio/prueba/"].includes(vuelta)) vuelta = WEB + "/";

  const q = await fetch(`${BASE}/auth/v1/user`, { headers: { apikey: PUBLICA, authorization: sesion } });
  if (!q.ok) { await q.body?.cancel(); return responde(401, { error: "sesion" }); }
  const yo = await q.json() as { id: string; email?: string };

  // En la web normal no se vende nada con la clave de prueba: ahí solo valen tarjetas de mentira
  const abierto = clave.includes("_test_") ? vuelta.endsWith("/prueba/") : vuelta === WEB + "/"; // en la dirección vieja no se vende
  if (accion === "estado") return responde(200, { abierto });
  if (accion === "comprar" && !abierto) return responde(503, { error: "clave" });

  try {
    const s = new Stripe(clave, { httpClient: Stripe.createFetchHttpClient(), maxNetworkRetries: 1, timeout: 20_000 });
    let fila = await lee(yo.id);
    if (accion === "sincro") return responde(200, { premium: fila?.cliente ? activo(await sincroniza(s, yo.id, fila.cliente)) : false });

    if (accion === "gestionar") {
      if (!fila?.cliente) return responde(404, { error: "nada" });
      return responde(200, { url: (await portal(s, fila.cliente, vuelta, idioma)).url });
    }

    if (accion === "baja") {
      if (!fila?.cliente) return responde(200, { ok: true });
      for (const c of (await s.checkout.sessions.list({ customer: fila.cliente, status: "open", limit: 20 })).data) await s.checkout.sessions.expire(c.id);
      for (const x of (await s.subscriptions.list({ customer: fila.cliente, status: "all", limit: 20 })).data) if (VIVAS.includes(x.status)) await s.subscriptions.cancel(x.id);
      const f = await sincroniza(s, yo.id, fila.cliente);
      return VIVAS.includes(f.estado) ? responde(502, { error: "stripe" }) : responde(200, { ok: true });
    }

    if (accion === "comprar") {
      if (!fila?.cliente) {
        const c = await s.customers.create({ email: yo.email, preferred_locales: [idioma], metadata: { usuario: yo.id } }, { idempotencyKey: `cliente-${yo.id}-${idioma}` });
        fila = { usuario: yo.id, cliente: c.id, estado: "ninguno" };
        await guarda(fila);
      }
      const cliente = fila.cliente!;
      // Una sola suscripción por persona
      const ya = await sincroniza(s, yo.id, cliente);
      if (ya.estado !== "incomplete" && VIVAS.includes(ya.estado)) return responde(409, { error: "ya" });
      for (const c of (await s.checkout.sessions.list({ customer: cliente, status: "open", limit: 20 })).data) await s.checkout.sessions.expire(c.id);
      const c = await s.checkout.sessions.create({
        mode: "subscription",
        customer: cliente,
        client_reference_id: yo.id,
        allow_promotion_codes: true, // los descuentos se crean en Stripe, en Cupones
        locale: idioma,
        line_items: [{ quantity: 1, price_data: { currency: "eur", unit_amount: PRECIO, tax_behavior: "inclusive", recurring: { interval: "month" }, product_data: { name: "Brío Premium", description: idioma === "en" ? "AI coach (30 messages a day) and 10 AI food photos a day. It renews every month until you cancel." : "Coach con IA (30 mensajes al día) y 10 fotos de comida con IA al día. Se renueva cada mes hasta que lo canceles." } } }],
        subscription_data: { metadata: { usuario: yo.id } },
        custom_text: { submit: { message: "Paga una persona mayor de edad. Se puede cancelar cuando quieras desde Brío." } },
        success_url: vuelta + "?premium=ok",
        cancel_url: vuelta + "?premium=no",
      });
      return responde(200, { url: c.url });
    }
    return responde(400, { error: "accion" });
  } catch (e) {
    if (e instanceof Stripe.errors.StripeError) console.error("Stripe", e.type, e.code, e.message);
    else console.error("Error", String(e));
    return responde(502, { error: "stripe" });
  }
}
