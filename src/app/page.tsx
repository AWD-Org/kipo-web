import { AppStoreButton } from "@/components/Chrome";
import { Grow } from "@/components/Grow";
import { HeroVisual } from "@/components/Hero";
import { KipoPet } from "@/components/KipoPet";
import { Parallax, Rise, SplitReveal } from "@/components/Motion";
import { Phone } from "@/components/Phone";
import { Cipher, Faq, Gallery, Rings, ThreeTaps } from "@/components/Sections";
import { Notice, Widget } from "@/components/Bits";
import { site } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": `${site.url}/#org`, name: site.company, url: site.url, email: site.email },
    {
      "@type": "MobileApplication", "@id": `${site.url}/#app`, name: "Kipo",
      operatingSystem: "iOS 17 o posterior", applicationCategory: "FinanceApplication",
      inLanguage: "es-MX", publisher: { "@id": `${site.url}/#org` },
      offers: { "@type": "Offer", price: "0", priceCurrency: "MXN" },
    },
    { "@type": "WebSite", "@id": `${site.url}/#web`, url: site.url, name: "Kipo", inLanguage: "es-MX" },
  ],
};

/** Contenedor y espaciado únicos para todas las secciones: todo alineado a la misma retícula. */
const wrap = "mx-auto w-full max-w-6xl px-4 sm:px-8";
const block = "py-24 md:py-36";
const h2 = "display text-[clamp(2.6rem,5vw,4.25rem)]";

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Portada */}
      <section className="relative overflow-hidden">
        <div aria-hidden className="mesh pointer-events-none absolute inset-x-0 top-0 h-[115%]" />
        <div className={`${wrap} relative grid min-h-svh items-center gap-12 pb-20 pt-32 md:grid-cols-12 md:pt-28`}>
          <div className="md:col-span-7">
            <SplitReveal as="h1" className="display text-[clamp(3.2rem,7.4vw,6.25rem)]">
              Cuida tu dinero.<br />Crece tu Kipo.
            </SplitReveal>
            <Rise delay={0.3}>
              <p className="mt-6 max-w-md text-lg text-ink-2 sm:text-xl">
                Anota un gasto en un segundo, sabe cuánto pagar de tus tarjetas sin intereses y ve
                a Kipo crecer cuando vas a buen ritmo.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <AppStoreButton />
                <span className="text-sm text-ink-3">Para iPhone con iOS 17 o posterior</span>
              </div>
              <ul className="mt-12 flex flex-wrap gap-2 text-sm text-ink-2">
                {["Cifrado en tu iPhone", "Sin números de tarjeta", "Funciona sin internet", "Hecha en México"].map((t) => (
                  <li key={t} className="glass rounded-full px-3.5 py-1.5">{t}</li>
                ))}
              </ul>
            </Rise>
          </div>
          <div className="md:col-span-5">
            <HeroVisual />
          </div>
        </div>
      </section>

      {/* Apple Pay */}
      <section className={`${wrap} ${block} grid items-center gap-14 md:grid-cols-12`}>
        <div className="md:col-span-6">
          <SplitReveal className={h2}>Pagas con Apple Pay. Kipo lo anota.</SplitReveal>
          <Rise>
            <p className="mt-6 max-w-md text-lg text-ink-2">
              Configuras un atajo una vez y cada pago sin contacto llega solo, en la moneda en la que
              pagaste. Tú nada más le pones categoría.
            </p>
            <p className="mt-4 max-w-md text-lg text-ink-2">
              Si Wallet tarda en mandar el monto, Kipo te avisa y abre el registro con todo lo demás ya escrito.
            </p>
          </Rise>
        </div>
        <div className="relative md:col-span-6">
          <div aria-hidden className="mesh mesh-soft absolute -inset-24 opacity-90" />
          <Rise stagger className="relative space-y-3">
            <Notice title="Anotado en Kipo" body="MXN 89.00 en Oxxo. Tócalo para clasificarlo." time="ahora" />
            <Notice title="Anotado en Kipo" body="EUR 12.50 en un café de París. Tócalo para clasificarlo." time="hace 2 h" />
            <Notice title="Falta el monto de tu pago" body="Apple Pay no mandó el monto de tu pago en Liverpool. Tócalo y escríbelo." time="ayer" dim />
          </Rise>
        </div>
      </section>

      {/* Tres toques */}
      <section aria-label="Registrar en tres toques"><ThreeTaps /></section>

      {/* Kipo crece */}
      <section aria-label="Kipo crece contigo"><Grow /></section>

      {/* Tarjetas */}
      <section className={`${wrap} ${block} grid items-center gap-14 md:grid-cols-12`}>
        <div className="relative order-2 md:order-1 md:col-span-5">
          <div aria-hidden className="mesh mesh-soft absolute -inset-24 opacity-90" />
          <div className="relative mx-auto w-[min(66vw,280px)]">
            <Parallax speed={0.08}>
              <Phone light="/screens/cards-light.jpg" dark="/screens/cards-dark.jpg" rest={{ x: 4, y: 14 }}
                     alt="Tarjetas en Kipo: BBVA Azul, pagas MXN 2,513.25 para no generar intereses antes del 5 de diciembre." />
            </Parallax>
            <Parallax speed={0.3} className="absolute -left-[20%] top-[14%] w-[62%] md:-left-[38%]">
              <Widget label="por pagar" value="MXN 2,513" detail="BBVA Azul · 5 dic" />
            </Parallax>
            <Parallax speed={0.45} className="absolute -right-[16%] bottom-[16%] w-[58%] md:-right-[30%]">
              <Widget label="usa hoy" value="BBVA Azul" detail="38 días" />
            </Parallax>
          </div>
        </div>
        <div className="order-1 md:order-2 md:col-span-6 md:col-start-7">
          <SplitReveal className={h2}>Tus tarjetas, sin intereses.</SplitReveal>
          <Rise>
            <p className="mt-6 max-w-md text-lg text-ink-2">
              Kipo calcula cuánto pagar antes de la fecha límite, meses sin intereses incluidos, y con qué
              tarjeta conviene comprar hoy para tener más días. Te avisa antes de que venza.
            </p>
            <ul className="mt-8 space-y-3 text-lg">
              {["Fecha de corte y de pago de cada tarjeta", "Meses sin intereses que faltan", "“Ya lo pagué” en un toque"].map((t) => (
                <li key={t} className="flex items-center gap-3">
                  <svg viewBox="0 0 24 24" className="size-5 shrink-0 text-[var(--positive)]" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <circle cx="12" cy="12" r="9" /><path d="m8 12 3 3 5-6" />
                  </svg>
                  {t}
                </li>
              ))}
            </ul>
          </Rise>
        </div>
      </section>

      {/* Todo lo demás */}
      <section className={`${wrap} ${block}`}>
        <SplitReveal className={`${h2} max-w-3xl`}>Lo demás, a un toque.</SplitReveal>
        <Rise stagger className="mt-14 grid gap-4 md:grid-cols-6">
          <article className="surface flex flex-col overflow-hidden rounded-[32px] p-7 md:col-span-3 md:row-span-2">
            <h3 className="text-2xl font-semibold">Dividir con amigos</h3>
            <p className="mt-2 max-w-sm text-ink-2">Divide un gasto al registrarlo y ve cuánto te debe cada quien. Cobrar comparte un mensaje; saldar lo cierra.</p>
            <div className="mx-auto -mb-24 mt-8 w-[min(64vw,250px)]">
              <Phone light="/screens/friends-light.jpg" alt="Amigos en Kipo: te deben MXN 1,574; Ana te debe MXN 1,512." rest={{ x: 8, y: 0 }} />
            </div>
          </article>
          <article className="surface rounded-[32px] p-7 md:col-span-3">
            <h3 className="text-2xl font-semibold">Límites que avisan</h3>
            <p className="mt-2 text-ink-2">Un límite para el mes o por categoría. Kipo te avisa al 80 % y si te pasas.</p>
            <div className="mt-8"><Rings /></div>
          </article>
          <article className="surface rounded-[32px] p-7 md:col-span-3">
            <h3 className="text-2xl font-semibold">Tu dinero, en tu moneda</h3>
            <p className="mt-2 text-ink-2">Cada gasto guarda su moneda original y lo ves en la tuya al tipo de cambio del día.</p>
            <p className="display mt-8 text-4xl">EUR 12.50 <span className="text-ink-3">→</span> MXN</p>
          </article>
          <article className="surface rounded-[32px] p-7 md:col-span-2">
            <h3 className="text-2xl font-semibold">Widgets</h3>
            <p className="mt-2 text-ink-2">Kipo, tu mes y lo que vence, en tu pantalla de inicio y de bloqueo.</p>
          </article>
          <article className="surface rounded-[32px] p-7 md:col-span-2">
            <h3 className="text-2xl font-semibold">Avisos a tiempo</h3>
            <p className="mt-2 text-ink-2">Antes de pagar tu tarjeta, qué tarjeta usar y cómo cerraste el mes.</p>
          </article>
          <article className="surface rounded-[32px] p-7 md:col-span-2">
            <h3 className="text-2xl font-semibold">Sin internet</h3>
            <p className="mt-2 text-ink-2">Todo se guarda en tu iPhone al instante y se respalda cuando hay señal.</p>
          </article>
        </Rise>
      </section>

      {/* Galería */}
      <section aria-label="Pantallas de la app"><Gallery /></section>

      {/* Privacidad */}
      <section className={`${wrap} ${block} grid items-center gap-14 md:grid-cols-12`}>
        <div className="md:col-span-6">
          <SplitReveal className={h2}>Ni nosotros vemos tus datos.</SplitReveal>
          <Rise>
            <p className="mt-6 max-w-md text-lg text-ink-2">
              Tus movimientos se cifran en tu iPhone antes de respaldarse. La llave es tuya: vive en tu
              Llavero de iCloud y en tu código de recuperación. Sin anuncios y sin rastreo.
            </p>
          </Rise>
        </div>
        <div className="relative md:col-span-6">
          <div aria-hidden className="mesh mesh-soft absolute -inset-20 opacity-80" />
          <div className="relative"><Cipher /></div>
        </div>
      </section>

      {/* Preguntas */}
      <section className={`${wrap} ${block} grid gap-12 md:grid-cols-12`}>
        <div className="md:col-span-4">
          <SplitReveal className={h2}>Preguntas.</SplitReveal>
          <p className="mt-4 text-lg text-ink-2">¿Algo más? Escríbenos a <a className="text-ink underline underline-offset-4" href={`mailto:${site.email}`}>{site.email}</a>.</p>
        </div>
        <div className="md:col-span-8"><Faq /></div>
      </section>

      {/* Cierre */}
      <section className="relative overflow-hidden">
        <div aria-hidden className="mesh mesh-soft pointer-events-none absolute -inset-x-20 inset-y-0" />
        <div className={`${wrap} relative flex flex-col items-center py-28 text-center md:py-40`}>
          <KipoPet stage="bloom" className="w-40 sm:w-52" label="Kipo en flor. Tócalo." />
          <SplitReveal className="display mt-8 text-[clamp(2.8rem,6vw,5.5rem)]">Tu Kipo te espera.</SplitReveal>
          <p className="mt-4 text-lg text-ink-2">Tócalo. Le gusta.</p>
          <div className="mt-10"><AppStoreButton /></div>
        </div>
      </section>
    </>
  );
}
