import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { supabaseForUser, fail, ORDER_FIELDS } from "../supabase";

export default defineTool({
  name: "get_order",
  title: "Ver encomenda",
  description: "Mostra uma encomenda (por id ou número) com as suas etapas e volumes.",
  inputSchema: {
    id: z.string().uuid().optional(),
    order_number: z.string().optional(),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: async ({ id, order_number }, ctx) => {
    if (!id && !order_number) return fail("Indique id ou order_number");
    const sb = supabaseForUser(ctx);
    let q = sb.from("production_orders").select(`${ORDER_FIELDS}, order_stages(stage,status,started_at,finished_at), order_colis(coli_number,coli_name,coli_barcode,status)`);
    q = id ? q.eq("id", id) : q.eq("order_number", order_number!);
    const { data, error } = await q.maybeSingle();
    if (error) return fail(error.message);
    if (!data) return fail("Encomenda não encontrada");
    return { content: [{ type: "text", text: JSON.stringify(data) }] };
  },
});
