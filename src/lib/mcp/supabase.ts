import { createClient } from "@supabase/supabase-js";
import type { ToolContext } from "@lovable.dev/mcp-js";

function env(names: string[]): string | undefined {
  for (const n of names) {
    const v = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env?.[n]?.trim();
    if (v) return v;
  }
  return undefined;
}

/** Cliente com a sessão OAuth do utilizador: as permissões (RLS) da app aplicam-se. */
export function supabaseForUser(ctx: ToolContext) {
  const token = ctx.getToken();
  if (!token) throw new Error("Sessão OAuth em falta");
  const url = env(["SUPABASE_URL", "VITE_SUPABASE_URL"]);
  const key = env(["SUPABASE_PUBLISHABLE_KEY", "VITE_SUPABASE_PUBLISHABLE_KEY", "SUPABASE_ANON_KEY"]);
  if (!url || !key) throw new Error("Configuração do servidor em falta");
  return createClient(url, key, {
    global: { headers: { Authorization: `Bearer ${token}` } },
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export const fail = (text: string) => ({ content: [{ type: "text" as const, text }], isError: true });
export const ORDER_FIELDS =
  "id, order_number, customer_order, gc_code, barcode, product_description, model_id, measure, structure_type, fabric_type, fabric_ref, color, finishing, laminate_code, entry_date, due_date, status, priority, notes, observation, created_at";
