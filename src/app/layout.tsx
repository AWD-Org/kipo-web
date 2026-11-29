import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Footer, Header, themeScript } from "@/components/Chrome";
import { SmoothScroll } from "@/components/Motion";
import { site } from "@/lib/site";
import "lenis/dist/lenis.css";
import "./globals.css";

/** Bricolage Grotesque, la misma fuente variable de la app (OFL). */
const bricolage = localFont({
  src: "../fonts/BricolageGrotesque.ttf",
  variable: "--font-bricolage",
  display: "swap",
  weight: "200 800",
});

const description =
  "Kipo es la app de finanzas para iPhone que anota tus pagos con Apple Pay, te dice cuánto pagar de tus tarjetas para no generar intereses y crece contigo. Hecha en México.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Kipo: cuida tu dinero, crece tu Kipo", template: "%s · Kipo" },
  description,
  applicationName: "Kipo",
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
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-svh bg-bg text-ink">
        <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-brand focus:px-4 focus:py-2 focus:text-on-brand">
          Ir al contenido
        </a>
        <SmoothScroll />
        <Header />
        <main id="contenido" className="overflow-x-clip">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
