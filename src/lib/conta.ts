/** Conta do simulador da home: vai junto com o cadastro quando a pessoa a preenche. */
export type Conta = { enviados: number; valor: number; fechados: number; negados: number };

const CHAVE = "salesorbius_conta";
export const EVENTO_CONTA = "salesorbius:conta";

export const reais = (n: number) => "R$ " + Math.round(n).toLocaleString("pt-BR");
export const semResposta = (c: Conta) => c.enviados - c.fechados - c.negados;

/** Aceita só números plausíveis: o valor vem do navegador. */
export function validarConta(valor: unknown): Conta | null {
  if (!valor || typeof valor !== "object") return null;
  const { enviados, valor: ticket, fechados, negados } = valor as Record<string, unknown>;
  const ok = (n: unknown, max: number): n is number =>
    typeof n === "number" && Number.isInteger(n) && n >= 0 && n <= max;
  if (!ok(enviados, 1000) || !ok(ticket, 10_000_000) || !ok(fechados, 1000) || !ok(negados, 1000)) return null;
  if (enviados < 1 || fechados + negados > enviados) return null;
  return { enviados, valor: ticket, fechados, negados };
}

/** Acrescenta a conta à situação relatada, que já tem coluna na planilha e no aviso. */
export function situacaoComConta(situacao: string, valor: unknown): string {
  const c = validarConta(valor);
  if (!c) return situacao;
  return `${situacao} | Conta do simulador: ${c.enviados} orçamentos/mês de ${reais(c.valor)}, ${c.fechados} viram pedido, ${c.negados} dizem não, ${semResposta(c)} sem resposta (${reais(semResposta(c) * c.valor)} parados por mês)`;
}

export function guardarConta(conta: Conta | null) {
  try {
    if (conta) sessionStorage.setItem(CHAVE, JSON.stringify(conta));
    else sessionStorage.removeItem(CHAVE);
    window.dispatchEvent(new Event(EVENTO_CONTA));
  } catch {
    // Sem armazenamento no navegador, o cadastro segue sem a conta.
  }
}

export function lerConta(): Conta | null {
  try {
    return validarConta(JSON.parse(sessionStorage.getItem(CHAVE) ?? "null"));
  } catch {
    return null;
  }
}
