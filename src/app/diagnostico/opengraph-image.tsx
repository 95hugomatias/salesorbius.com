import { ogSize, renderOgImage } from "@/lib/og-image";

export const alt = "Diagnóstico comercial gratuito para indústrias B2B";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({
    label: "Diagnóstico gratuito",
    title: "Entenda onde sua indústria perde vendas",
  });
}
