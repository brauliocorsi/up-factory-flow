import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { supabaseForUser, fail, ORDER_FIELDS } from "../supabase";
import { orderFields, toRow } from "./orderInput";

export default defineTool({
  name: "update_order",
  title: "Editar encomenda",
  description: "Altera os dados de uma encomenda existente (só os campos indicados).",
  inputSchema: {
    id: z.string().uuid().describe("Id da encomenda."),
    order_number: z.string().min(1).optional(),
    ...orderFields,
  },
  annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: true, openWorldHint: false },
  handler: async ({ id, ...rest }, ctx) => {
    const sb = supabaseForUser(ctx);
    try {
      const row = await toRow(sb, rest);
      if (!Object.keys(row).length) return fail("Nada para alterar");
      const { data, error } = await sb.from("production_orders").update(row).eq("id", id).select(ORDER_FIELDS).maybeSingle();
      if (error) return fail(error.message);
      if (!data) return fail("Encomenda não encontrada ou sem permissão");
      return { content: [{ type: "text", text: JSON.stringify(data) }] };
    } catch (e) {
      return fail(e instanceof Error ? e.message : "Erro");
    }
  },
});
