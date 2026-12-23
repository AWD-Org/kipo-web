import { ApplePayStory } from "@/components/ApplePayStory";
import { AppStoreButton } from "@/components/Chrome";
import { Features } from "@/components/Features";
import { Grow, Plants } from "@/components/Grow";
import { HeroVisual } from "@/components/Hero";
import { KipoPet } from "@/components/KipoPet";
import { Rise, SplitReveal } from "@/components/Motion";
import { Faq } from "@/components/Sections";
import { FAQ } from "@/lib/faq";
import { Screens } from "@/components/Screens";
import { site } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization", "@id": `${site.url}/#org`, name: site.company, url: site.url, email: site.email,
      logo: `${site.url}/app-icon.png`, description: "Startup mexicana que desarrolla Kipo, app de finanzas personales para iPhone.",
      contactPoint: { "@type": "ContactPoint", contactType: "customer support", email: site.email, url: `${site.url}/soporte/`, availableLanguage: "es" },
    },
    {
      "@type": "MobileApplication", "@id": `${site.url}/#app`, name: "Kipo",
      description: "App de finanzas personales para iPhone: registra gastos e ingresos, también solos con Apple Pay, calcula cuánto pagar de tus tarjetas de crédito para no generar intereses y lleva tus meses sin intereses.",
      operatingSystem: "iOS 17 o posterior", applicationCategory: "FinanceApplication",
      inLanguage: "es-MX", countriesSupported: "MX", publisher: { "@id": `${site.url}/#org` },
      image: `${site.url}/app-icon.png`, screenshot: `${site.url}/screens/home-light.jpg`,
      featureList: [
        "Registro automático de pagos con Apple Pay", "Gastos e ingresos en tres toques",
        "Cuánto pagar de cada tarjeta de crédito para no generar intereses", "Meses sin intereses",
        "Límites por mes y por categoría", "Dividir gastos con amigos", "Estadísticas de gasto",
        "Varias monedas", "Categorías propias", "Bloqueo con Face ID", "Respaldo cifrado de extremo a extremo",
      ],
      offers: { "@type": "Offer", price: "0", priceCurrency: "MXN" },
    },
    { "@type": "WebSite", "@id": `${site.url}/#web`, url: site.url, name: "Kipo", inLanguage: "es-MX", publisher: { "@id": `${site.url}/#org` } },
    {
      "@type": "FAQPage", "@id": `${site.url}/#faq`, inLanguage: "es-MX",
      mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

/** Contenedor y espaciado únicos para todas las secciones: todo alineado a la misma retícula. */
const wrap = "mx-auto w-full max-w-7xl px-3 sm:px-4";
const block = "py-24 md:py-36";
const h2 = "display text-[clamp(2.6rem,5vw,4.25rem)]";

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Portada */}
      <section className="relative overflow-hidden">
        <div aria-hidden className="mesh pointer-events-none absolute inset-x-0 top-0 h-[115%]" />
        <div className={`${wrap} relative grid min-h-svh items-center gap-16 pb-20 pt-32 md:grid-cols-12 md:pt-28`}>
          <div className="md:col-span-7">
            <SplitReveal as="h1" className="display text-[clamp(3.2rem,7.4vw,6.25rem)]">
              Cuida tu dinero.<br />Crece tu Kipo.
            </SplitReveal>
            <Rise delay={0.3}>
              <p className="mt-6 max-w-md text-lg text-ink-2 sm:text-xl">
                Kipo lleva la cuenta de lo que gastas y lo que te pagan, te dice cuánto pagar de cada tarjeta para no
                generar intereses y crece contigo cuando tus finanzas van bien.
              </p>
              <div className="mt-10"><AppStoreButton /></div>
            </Rise>
          </div>
          <div className="md:col-span-5"><HeroVisual /></div>
        </div>
      </section>

      {/* 1. Lo principal: el registro automático con Apple Pay. */}
      <section aria-label="Registro automático con Apple Pay"><ApplePayStory /></section>

      {/* 2. Todo lo demás que hace la app, de lo diario a lo que salva el mes. */}
      <section aria-label="Funciones de Kipo"><Features /></section>

      {/* La app por dentro: pantallas reales. */}
      <section aria-label="Pantallas de Kipo"><Screens /></section>

      {/* 3. Kipo: cómo crece y qué planta elegir. */}
      <section aria-label="Kipo crece contigo"><Grow /></section>
      <section className={`${wrap} ${block}`} aria-label="Elige tu Kipo">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <SplitReveal className={`${h2} md:col-span-7`}>Elige tu Kipo.</SplitReveal>
          <Rise className="md:col-span-5">
            <p className="text-lg text-ink-2">
              Hay tres, según qué tanto control quieras llevar. La eliges al empezar y puedes cambiarla
              cuando quieras sin perder lo que ya creció.
            </p>
          </Rise>
        </div>
        <Rise className="mt-14"><Plants /></Rise>
      </section>

      {/* Preguntas */}
      <section className={`${wrap} ${block}`}>
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <SplitReveal className={h2}>Preguntas.</SplitReveal>
            <p className="mt-4 text-lg text-ink-2">¿Algo más? Escríbenos a <a className="text-ink underline underline-offset-4" href={`mailto:${site.email}`}>{site.email}</a>.</p>
          </div>
          <div className="mt-12"><Faq /></div>
        </div>
      </section>

      {/* Cierre */}
      <section className="relative overflow-hidden">
        <div aria-hidden className="mesh mesh-soft pointer-events-none absolute -inset-x-20 inset-y-0" />
        <div className={`${wrap} relative flex flex-col items-center py-28 text-center md:py-40`}>
          <KipoPet stage="bloom" className="w-40 sm:w-52" label="Kipo en flor. Tócalo." />
          <SplitReveal className="display mt-8 text-[clamp(2.8rem,6vw,5.5rem)]">Tu Kipo te espera.</SplitReveal>
          <p className="mt-4 text-lg text-ink-2">Llega muy pronto a la App Store. Mientras, puedes tocarlo: le gusta.</p>
          <div className="mt-10"><AppStoreButton /></div>
        </div>
      </section>
    </>
  );
}
