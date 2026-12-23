import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Footer, Header, themeScript } from "@/components/Chrome";
import { site } from "@/lib/site";
import "./globals.css";

/** Bricolage Grotesque, la misma fuente variable de la app (OFL). */
const bricolage = localFont({
  src: "../fonts/BricolageGrotesque.ttf",
  variable: "--font-bricolage",
  display: "swap",
  weight: "200 800",
});

/** ~150 caracteres: lo que Google muestra completo. Con lo que la gente busca: gastos, tarjetas, meses sin intereses. */
const description =
  "Tus gastos se registran solos con Apple Pay. Kipo te dice cuánto pagar de tus tarjetas para no generar intereses y lleva tus meses sin intereses.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Kipo: app de gastos y tarjetas de crédito para iPhone", template: "%s · Kipo" },
  description,
  applicationName: "Kipo",
  category: "finance",
  creator: site.company,
  publisher: site.company,
  formatDetection: { telephone: false, email: false, address: false },
  alternates: { canonical: "/", languages: { "es-MX": "/" } },
  robots: { index: true, follow: true, googleBot: { "max-image-preview": "large", "max-snippet": -1 } },
  openGraph: {
    type: "website", url: "/", siteName: "Kipo", locale: "es_MX",
    title: "Kipo: cuida tu dinero, crece tu Kipo", description,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Kipo: cuida tu dinero, crece tu Kipo. App para iPhone." }],
  },
  twitter: { card: "summary_large_image", title: "Kipo: cuida tu dinero, crece tu Kipo", description, images: ["/og.jpg"] },
  appleWebApp: { title: "Kipo" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-MX" className={bricolage.variable} suppressHydrationWarning>
      <body className="min-h-svh bg-bg text-ink">
        {/* Aquí y no en un <head> propio: con él, React a veces perdía su lugar al hidratar (error 418),
            volvía a pintar todo y se perdía el tema. Va primero para correr antes de pintar. */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-brand focus:px-4 focus:py-2 focus:text-on-brand">
          Ir al contenido
        </a>
        <Header />
        <main id="contenido" className="overflow-x-clip">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
