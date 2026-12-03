import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { supabaseForUser, fail, ORDER_FIELDS } from "../supabase";
import { orderFields, toRow } from "./orderInput";

export default defineTool({
  name: "create_order",
  title: "Criar encomenda",
  description: "Cria uma encomenda de produção; as etapas e volumes são criados automaticamente pelo modelo.",
  inputSchema: {
    order_number: z.string().min(1).describe("Número da encomenda (ex.: 17328-01)."),
    ...orderFields,
    product_description: z.string().min(1).describe("Nome/descrição do produto."),
  },
  annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: false },
  handler: async (input, ctx) => {
    const sb = supabaseForUser(ctx);
    try {
      const row = await toRow(sb, input);
      row.created_by = ctx.getUserId();
      const { data, error } = await sb.from("production_orders").insert(row).select(ORDER_FIELDS).single();
      if (error) return fail(error.message);
      return { content: [{ type: "text", text: JSON.stringify(data) }] };
    } catch (e) {
      return fail(e instanceof Error ? e.message : "Erro");
    }
  },
});
