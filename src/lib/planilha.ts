import "server-only";

type Resposta = { ok: true; solicitacao_id: string; ja_confirmado?: boolean };

/**
 * Envia para o Apps Script da planilha de leads (scripts/planilha/formulario.gs).
 * Só retorna se a planilha confirmar a gravação; em qualquer outro caso, lança erro.
 */
export async function enviarPlanilha(
  acao: "lead" | "confirmar",
  dados: Record<string, string> & { solicitacao_id: string }
): Promise<Resposta> {
  const url = process.env.PLANILHA_URL;
  const senha = process.env.PLANILHA_SENHA;
  if (!url || !senha) throw new Error("PLANILHA_URL ou PLANILHA_SENHA não configurada.");

  // O Apps Script responde sempre 200 (com redirecionamento), então o corpo é que vale.
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    signal: AbortSignal.timeout(25000),
    cache: "no-store",
    body: JSON.stringify({ ...dados, acao, senha }),
  });
  const result = await response.json().catch(() => null);
  if (!response.ok || result?.ok !== true || result.solicitacao_id !== dados.solicitacao_id) {
    throw new Error(`Planilha recusou o envio: ${response.status} ${result?.erro ?? "resposta inesperada"}`);
  }
  return result;
}

/** Data e hora de Brasília, no formato usado na planilha. */
export function dataEntrada(data: Date): string {
  const fuso = { timeZone: "America/Sao_Paulo" };
  return `${data.toLocaleDateString("pt-BR", fuso)} - ${data.toLocaleTimeString("pt-BR", { ...fuso, hour12: false })}`;
}
