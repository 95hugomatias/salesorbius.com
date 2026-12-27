/** Endereço do Sales Signal com a origem da visita, para medir quem veio da Salesorbius. */
export function salesSignalUrl(lugar: "menu" | "rodape" | "home" | "home_demo", caminho = "/") {
  const url = new URL(caminho, "https://salessignal.com.br");
  url.searchParams.set("utm_source", "salesorbius");
  url.searchParams.set("utm_medium", "site");
  url.searchParams.set("utm_campaign", lugar);
  return url.toString();
}
