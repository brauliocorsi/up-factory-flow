import { z } from "zod";

/** Campos editáveis de uma encomenda (criação e edição). */
export const orderFields = {
  product_description: z.string().min(1).optional().describe("Nome/descrição do produto."),
  model_code: z.string().optional().describe("Código do modelo (ex.: 123) — liga a encomenda às rotas, tempos e volumes."),
  category: z.enum(["CAM", "SOF"]).optional().describe("Categoria do modelo: CAM (Camas) ou SOF (Sofás). Necessária porque os códigos de modelo se repetem entre categorias; se faltar, é deduzida do gc_code."),
  gc_code: z.string().optional().describe("Código GestãoClick do produto (CAM… 18/21 caracteres ou EAN-13)."),
  customer_order: z.string().optional().describe("Número da encomenda do cliente."),
  measure: z.string().optional().describe("Medida, ex.: 190x140."),
  structure_type: z.string().optional().describe("Código da estrutura (01 Simples, 02 Coxim, 03 Alongada…)."),
  fabric_type: z.string().optional(),
  fabric_ref: z.string().optional(),
  color: z.string().optional(),
  finishing: z.enum(["N", "F"]).optional().describe("N Normal, F Flutuante."),
  laminate_code: z.enum(["L01", "L02", "L03", "L04", "L05", "L06"]).optional(),
  entry_date: z.string().optional().describe("Data de entrada AAAA-MM-DD."),
  due_date: z.string().optional().describe("Data de saída AAAA-MM-DD."),
  priority: z.coerce.number().int().min(0).max(10).optional(),
  notes: z.string().optional(),
  observation: z.string().optional(),
};

type SB = { from: (t: string) => any };

/** Converte os campos recebidos numa linha da tabela, resolvendo o código do modelo. */
export async function toRow(sb: SB, input: Record<string, unknown>) {
  const row: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(input)) if (v !== undefined && k !== "model_code" && k !== "category") row[k] = v;
  if (typeof input.model_code === "string" && input.model_code) {
    const gc = typeof input.gc_code === "string" ? input.gc_code.toUpperCase() : "";
    const cat = (input.category as string | undefined) ?? (/^(PER)?CAM/.test(gc) ? "CAM" : /^(PER)?SO[FM]/.test(gc) ? "SOF" : undefined);
    const { data, error } = await sb.from("models").select("id, name, ref_categories(code)").eq("code", input.model_code).eq("retired", false);
    if (error) throw new Error(error.message);
    const list = ((data ?? []) as { id: string; name: string; ref_categories: { code: string } | null }[])
      .filter((m) => !cat || m.ref_categories?.code === cat);
    if (list.length === 0) throw new Error(`Modelo ${input.model_code}${cat ? ` (${cat})` : ""} não existe`);
    if (list.length > 1) throw new Error(`O código ${input.model_code} existe em várias categorias (${list.map((m) => `${m.name} ${m.ref_categories?.code ?? ""}`).join(", ")}). Indique category: CAM ou SOF.`);
    row.model_id = list[0].id;
  }
  return row;
}
