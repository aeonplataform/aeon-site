import type { NextConfig } from "next";

const supabaseHost = process.env.NEXT_PUBLIC_SUPABASE_URL ? new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).hostname : "*.supabase.co";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
  images: {
    remotePatterns: [{ protocol: "https", hostname: supabaseHost, pathname: "/storage/v1/object/public/**" }],
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // Nenhuma página pode ser aberta dentro de outro site, exceto a prévia dos Links da Bio, que o AEON OS mostra.
      { source: "/:path((?!links/previa$).*)", headers: [{ key: "X-Frame-Options", value: "SAMEORIGIN" }] },
      {
        source: "/links/previa",
        headers: [
          { key: "Content-Security-Policy", value: "frame-ancestors 'self' https://gestao.aeonplataform.com.br https://*.vercel.app" },
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          { key: "Cache-Control", value: "no-store" },
        ],
      },
      // Devolutivas individuais: fora dos buscadores e sem cópia em cache.
      {
        source: "/:p(move|growth)/resultado",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          { key: "Cache-Control", value: "private, no-store" },
        ],
      },
      { source: "/admin/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
    ];
  },
  async rewrites() {
    return [
      // Diagnóstico AEON: página independente em /diagnostico (arquivos em public/diagnostico)
      { source: "/diagnostico", destination: "/diagnostico/index.html" },
      // Endereços antigos de imagens do diagnóstico continuam funcionando
      { source: "/assets/:path*", destination: "/diagnostico/assets/:path*" },
    ];
  },
  async redirects() {
    // Endereços do AEON OS que existiam em aeonplataform.com.br continuam levando ao painel de gestão.
    return [
      { source: "/:p(os|gestao|gestao-previa|operacoes|criativo|equipe)", destination: "https://gestao.aeonplataform.com.br/", permanent: true },
      { source: "/:p(os|gestao|gestao-previa|operacoes|criativo|equipe).html", destination: "https://gestao.aeonplataform.com.br/", permanent: true },
      { source: "/portal", destination: "https://gestao.aeonplataform.com.br/portal.html", permanent: true },
      { source: "/portal.html", destination: "https://gestao.aeonplataform.com.br/portal.html", permanent: true },
      // O AEON Presence passou a se chamar AEON Move. Campanha e acesso à devolutiva seguem no endereço novo.
      { source: "/presence", destination: "/move", permanent: true },
      { source: "/presence/:path*", destination: "/move/:path*", permanent: true },
      { source: "/servicos.html", destination: "/ecossistema", permanent: true },
      { source: "/editora.html", destination: "/", permanent: true },
      { source: "/privacidade.html", destination: "/privacidade", permanent: true },
      { source: "/diagnostico.html", destination: "/diagnostico", permanent: true },
      { source: "/diagnostico/index.html", destination: "/diagnostico", permanent: true },
    ];
  },
};

export default nextConfig;
