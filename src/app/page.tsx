import Image from "next/image";
import { AppStoreButton } from "@/components/Chrome";
import { Grow } from "@/components/Grow";
import { Kipo } from "@/components/Kipo";
import { Phone } from "@/components/Phone";
import { Reveal } from "@/components/Reveal";
import { site } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization", "@id": `${site.url}/#org`, name: site.company,
      url: site.url, email: site.email,
    },
    {
      "@type": "MobileApplication", "@id": `${site.url}/#app`, name: "Kipo",
      operatingSystem: "iOS 17 o posterior", applicationCategory: "FinanceApplication",
      inLanguage: "es-MX", publisher: { "@id": `${site.url}/#org` },
      offers: { "@type": "Offer", price: "0", priceCurrency: "MXN" },
    },
    { "@type": "WebSite", "@id": `${site.url}/#web`, url: site.url, name: "Kipo", inLanguage: "es-MX" },
  ],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Portada: la frase de la app, el botón y Kipo asomado sobre el iPhone. */}
      <section className="relative overflow-hidden">
        <div aria-hidden className="mesh pointer-events-none absolute inset-x-0 top-0 h-[115%]" />
        <div className="relative mx-auto grid min-h-svh max-w-6xl items-center gap-12 px-4 pb-20 pt-36 sm:px-8 md:grid-cols-[1.15fr_0.85fr] md:pt-32">
          <div>
            <h1 className="display text-[clamp(3.2rem,7.6vw,6.25rem)]">
              Cuida tu dinero.<br />Crece tu Kipo.
            </h1>
            <p className="mt-6 max-w-md text-lg text-ink-2 sm:text-xl">
              Anota un gasto en un segundo, sabe cuánto pagar de tus tarjetas sin intereses y ve
              a Kipo crecer cuando vas a buen ritmo.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <AppStoreButton />
              <span className="text-sm text-ink-3">Para iPhone con iOS 17 o posterior</span>
            </div>
          </div>
          <div className="relative mx-auto mt-16 w-[min(62vw,300px)] md:mt-10">
            <Kipo stage="seedling" mood="attentive" className="absolute -top-[17%] left-[52%] z-10 w-[40%] -translate-x-1/2 text-ink" />
            <Phone light="/screens/home-light.jpg" dark="/screens/home-dark.jpg" priority
                   alt="Inicio de Kipo: lo gastado en noviembre, MXN 6,957.18, cuánto queda al día, lo que hay por pagar y la tarjeta que conviene usar hoy." />
          </div>
        </div>
      </section>

      {/* Apple Pay: el pago llega solo. */}
      <section className="mx-auto grid max-w-6xl items-center gap-14 px-4 py-24 sm:px-8 md:grid-cols-2 md:py-40">
        <Reveal>
          <h2 className="display text-[clamp(2.6rem,5vw,4.25rem)]">Pagas con Apple&nbsp;Pay. Kipo lo anota.</h2>
          <p className="mt-6 max-w-md text-lg text-ink-2">
            Configuras un atajo una vez y cada pago sin contacto llega solo, en la moneda en la que
            pagaste. Tú nada más le pones categoría.
          </p>
          <p className="mt-4 max-w-md text-lg text-ink-2">
            ¿Pagaste en efectivo? Monto, categoría y listo: tres toques.
          </p>
        </Reveal>
        <Reveal delay={0.1} className="relative mx-auto w-full max-w-md">
          <div aria-hidden className="mesh mesh-soft absolute -inset-24 opacity-90" />
          <div className="relative space-y-3">
            <Notice title="Anotado en Kipo" body="MXN 89.00 en Oxxo. Tócalo para clasificarlo." time="ahora" />
            <Notice title="Anotado en Kipo" body="EUR 12.50 en un café de París. Tócalo para clasificarlo." time="hace 2 h" dim />
          </div>
        </Reveal>
      </section>

      {/* El elemento firma: Kipo crece con el scroll. */}
      <section aria-label="Kipo crece contigo">
        <Grow />
      </section>

      {/* Tarjetas: cuánto pagar y con cuál comprar. */}
      <section className="mx-auto grid max-w-6xl items-center gap-14 px-4 py-24 sm:px-8 md:grid-cols-2 md:py-40">
        <Reveal className="order-2 md:order-1">
          <div className="relative mx-auto max-w-md">
            <div aria-hidden className="mesh mesh-soft absolute -inset-24 opacity-90" />
            <div className="relative grid grid-cols-2 gap-3">
              <Widget label="por pagar" value="MXN 2,513" detail="BBVA Azul · 5 dic" />
              <Widget label="usa hoy" value="BBVA Azul" detail="38 días" />
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="order-1 md:order-2">
          <h2 className="display text-[clamp(2.6rem,5vw,4.25rem)]">Tus tarjetas,<br />sin intereses.</h2>
          <p className="mt-6 max-w-md text-lg text-ink-2">
            Kipo te dice cuánto pagar antes de la fecha límite y con qué tarjeta conviene comprar
            hoy para tener más días. Te avisa antes de que venza.
          </p>
        </Reveal>
      </section>

      {/* Privacidad. */}
      <section className="mx-auto max-w-6xl px-4 py-24 sm:px-8 md:py-32">
        <Reveal className="max-w-3xl">
          <h2 className="display text-[clamp(2.6rem,5vw,4.25rem)]">Ni nosotros vemos tus datos.</h2>
          <p className="mt-6 max-w-xl text-lg text-ink-2">
            Tus movimientos se cifran en tu iPhone antes de respaldarse. La llave es tuya: vive en tu
            Llavero de iCloud y en tu código de recuperación. Kipo no pide números de tarjeta ni
            acceso a tu banco, y no tiene anuncios ni rastreo.
          </p>
        </Reveal>
      </section>

      {/* Cierre. */}
      <section className="relative overflow-hidden">
        <div aria-hidden className="mesh mesh-soft pointer-events-none absolute -inset-x-20 inset-y-0" />
        <div className="relative mx-auto flex max-w-6xl flex-col items-center px-4 py-28 text-center sm:px-8">
          <Kipo stage="bloom" mood="happy" className="w-40 text-ink sm:w-52" />
          <h2 className="display mt-8 text-5xl sm:text-7xl">Tu Kipo te espera.</h2>
          <div className="mt-10"><AppStoreButton /></div>
        </div>
      </section>
    </>
  );
}

function Notice({ title, body, time, dim }: { title: string; body: string; time: string; dim?: boolean }) {
  return (
    <div className={`glass flex items-start gap-3 rounded-[28px] p-4 shadow-[0_20px_40px_-24px_rgb(0_0_0/0.35)] ${dim ? "opacity-70" : ""}`}>
      <Image src="/app-icon.png" alt="" aria-hidden width={44} height={44} className="size-11 shrink-0 rounded-[11px]" />
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-2">
          <p className="font-semibold">{title}</p>
          <p className="text-xs text-ink-3">{time}</p>
        </div>
        <p className="text-[15px] leading-snug text-ink-2">{body}</p>
      </div>
    </div>
  );
}

function Widget({ label, value, detail }: { label: string; value: string; detail: string }) {
  return (
    <div className="glass rounded-[24px] p-5 shadow-[0_20px_40px_-26px_rgb(0_0_0/0.35)]">
      <p className="text-sm text-ink-2">{label}</p>
      <p className="display mt-5 text-[clamp(1.4rem,3.4vw,2rem)]">{value}</p>
      <p className="mt-2 text-sm text-ink-2">{detail}</p>
    </div>
  );
}
