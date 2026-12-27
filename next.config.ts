import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // non-www → www (single hop, 301)
      {
        source: "/:path*",
        has: [{ type: "host", value: "salesorbius.com" }],
        destination: "https://www.salesorbius.com/:path*",
        permanent: true,
      },
      // .com.br (com e sem www) → site principal no .com
      {
        source: "/:path*",
        has: [{ type: "host", value: "(?:www\\.)?salesorbius\\.com\\.br" }],
        destination: "https://www.salesorbius.com/:path*",
        permanent: true,
      },
      // Página antiga do Sales Signal → site do produto (as páginas de privacidade continuam aqui)
      {
        source: "/sales-signal",
        destination: "https://salessignal.com.br/?utm_source=salesorbius&utm_medium=site&utm_campaign=pagina_sales_signal",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
