import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { supabaseForUser, fail } from "../supabase";

export default defineTool({
  name: "delete_order",
  title: "Apagar encomenda",
  description: "Apaga definitivamente uma encomenda e as suas etapas e volumes. Só administradores. Confirme com o utilizador antes.",
  inputSchema: { id: z.string().uuid().describe("Id da encomenda.") },
  annotations: { readOnlyHint: false, destructiveHint: true, idempotentHint: true, openWorldHint: false },
  handler: async ({ id }, ctx) => {
    const sb = supabaseForUser(ctx);
    const { data, error } = await sb.from("production_orders").delete().eq("id", id).select("id, order_number");
    if (error) return fail(error.message);
    if (!data?.length) return fail("Encomenda não encontrada ou sem permissão (apagar é só para administradores)");
    return { content: [{ type: "text", text: `Apagada: ${data[0].order_number}` }] };
  },
});
