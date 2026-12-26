export const STORAGE_KEY = "salesorbius_solicitacao";

/** Guarda a solicitação para o botão de confirmação em /obrigado. */
export function guardarSolicitacao(solicitacaoId: unknown, lpCluster: string) {
  try {
    sessionStorage.removeItem(STORAGE_KEY);
    if (typeof solicitacaoId !== "string" || !solicitacaoId) return;
    sessionStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ solicitacao_id: solicitacaoId, lp_cluster: lpCluster })
    );
  } catch {
    // Uma restrição do navegador não deve impedir a conclusão do cadastro.
    console.warn("Não foi possível guardar os dados para a confirmação.");
  }
}
