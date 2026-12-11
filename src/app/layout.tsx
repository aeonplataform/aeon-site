import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Inter_Tight } from "next/font/google";
import { getSettings } from "@/lib/data";
import { SITE_URL } from "@/lib/env";
import "./globals.css";

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-display-face",
  display: "swap",
});

const inter = Inter_Tight({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings();
  const og = s.og_image_url || "/og/aeon.jpg";
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: s.seo_title, template: "%s | AEON" },
    description: s.seo_description,
    applicationName: "AEON",
    openGraph: {
      type: "website",
      locale: "pt_BR",
      siteName: "AEON",
      title: s.seo_title,
      description: s.seo_description,
      images: [{ url: og, width: 1200, height: 630, alt: "AEON, ecossistema editorial" }],
    },
    twitter: { card: "summary_large_image", title: s.seo_title, description: s.seo_description, images: [og] },
    alternates: { canonical: "/" },
  };
}

export const viewport: Viewport = {
  themeColor: "#5989aa",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${bodoni.variable} ${inter.variable}`}>
      <body>
        {/* Links de redefinição de senha do AEON OS chegam na raiz do domínio: encaminha para a página certa. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){if(location.pathname!=='/')return;var h=new URLSearchParams(location.hash.slice(1)),q=new URLSearchParams(location.search);if(h.get('type')==='recovery'||(h.has('access_token')&&h.has('refresh_token'))||q.has('code')||q.has('token_hash')||q.get('type')==='recovery'||h.has('error_code')){location.replace('/redefinir-senha.html'+location.search+location.hash)}})();`,
          }}
        />
        <noscript>
          <style>{`.reveal,.scatter-chip,.born,.flow-step{opacity:1!important;transform:none!important}.author-photo{-webkit-mask:none!important;mask:none!important}.draw path{stroke-dashoffset:0!important}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
