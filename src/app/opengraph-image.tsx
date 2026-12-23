import { ogSize, renderOgImage } from "@/lib/og-image";

export const alt = "Salesorbius: processo comercial para indústrias B2B";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({
    label: "Processo Comercial para Indústrias B2B",
    title: "Venda todo mês com previsibilidade, sem depender de indicação",
  });
}
