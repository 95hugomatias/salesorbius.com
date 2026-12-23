import { ogSize, renderOgImage } from "@/lib/og-image";

export const alt = "Blog da Salesorbius sobre vendas B2B para indústrias";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({
    label: "Blog",
    title: "Processo comercial, prospecção e vendas para indústrias B2B",
  });
}
