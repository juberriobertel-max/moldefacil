import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import Script from "next/script";
import { siteUrl } from "@/lib/site-url";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "MoldeFácil — Patrones de costura a medida",
  description:
    "Crea moldes de costura a medida en segundos desde una foto, estilos de moda o plantillas base. Descarga gratis tu patrón en PDF a escala real 1:1 listo para imprimir en casa.",
  keywords: [
    "moldes de costura",
    "patrones de costura gratis",
    "patronaje a medida",
    "moldes PDF escala 1:1",
    "patrones vestido cruzado",
    "costura casera",
    "MoldeFácil",
  ],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "MoldeFácil — Patrones de costura a medida",
    description:
      "Diseña moldes de vestido, blusa, falda, pantalón o conjunto a tu talla exacta y descárgalos gratis en PDF 1:1 listo para imprimir en hojas Carta o A4.",
    type: "website",
    locale: "es_ES",
    siteName: "MoldeFácil",
  },
  twitter: {
    card: "summary_large_image",
    title: "MoldeFácil — Patrones de costura a medida",
    description:
      "Crea tus moldes de costura a medida desde una foto o estilo de moda e imprímelos en escala real 1:1.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#FAF8F5] text-slate-800 text-base">
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var h=location.hash||"";var m=h.match(/(?:^|[#&])mf_migrate=([A-Za-z0-9_-]+)/);if(!m)return;var b=m[1].replace(/-/g,"+").replace(/_/g,"/");while(b.length%4)b+="=";var bytes=Uint8Array.from(atob(b),function(c){return c.charCodeAt(0)});var data=JSON.parse(new TextDecoder().decode(bytes));var allowed=["moldefacil_perfiles_medidas","moldefacil_pedidos_taller","moldefacil_ultimo_patron"];if(data&&typeof data==="object"){allowed.forEach(function(k){if(localStorage.getItem(k)===null&&typeof data[k]==="string"){localStorage.setItem(k,data[k]);}});}var clean=h.replace(/(?:^|[#&])mf_migrate=[A-Za-z0-9_-]+/,"").replace(/^&/,"#");history.replaceState(null,"",location.pathname+location.search+(clean==="#"?"":clean));}catch(e){}})();`,
          }}
        />
        {children}
        <footer className="border-t border-slate-200 py-5 px-4 text-center text-sm text-slate-600">
          <nav aria-label="Información del sitio" className="flex flex-wrap justify-center gap-4">
            <Link href="/molde">Moldes PDF</Link>
            <Link href="/privacidad">Privacidad</Link>
            <Link href="/terminos">Términos de uso</Link>
            <Link href="/comunidad/normas">Normas de la comunidad</Link>
          </nav>
        </footer>
        <Script
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon={JSON.stringify({ token: "87020ef11e954ae3bd7d23a8d24d49aa" })}
          strategy="afterInteractive"
        />
        <Script
          id="adsterra-social-bar"
          data-cfasync="false"
          src="https://bauval.org/14/ccd4ff8f26ce1e8b75910f2b66277cb2"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
