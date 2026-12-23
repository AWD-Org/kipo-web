import type { Metadata } from "next";
import Link from "next/link";
import { Faq } from "@/components/Sections";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Soporte",
  description: "Ayuda con Kipo: cómo conectar Apple Pay, qué hacer si un pago no llega, cambiar de iPhone, exportar tus movimientos o borrar tu cuenta.",
  alternates: { canonical: "/soporte/" },
};

const mail = `mailto:${site.email}?subject=${encodeURIComponent("Soporte de Kipo")}`;

/** Un tema de ayuda: título y pasos o respuestas cortas. */
function Topic({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-28">
      <h2 className="display text-3xl text-ink sm:text-4xl">{title}</h2>
      <div className="mt-5 space-y-4 text-[17px] leading-relaxed text-ink-2 [&_b]:font-semibold [&_b]:text-ink">{children}</div>
    </section>
  );
}

/** Página de soporte: lo que más se pregunta, resuelto aquí, y el correo para todo lo demás. */
export default function Soporte() {
  return (
    <article className="relative">
      <div aria-hidden className="mesh pointer-events-none absolute inset-x-0 top-0 h-[420px] opacity-55" />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-3 pb-24 pt-32 sm:px-4 lg:grid-cols-12 lg:gap-16">
        {/* En escritorio, la entrada y los temas se quedan fijos a la izquierda mientras lees. */}
        <header className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
          <h1 className="display text-5xl sm:text-6xl">Soporte</h1>
          <p className="mt-6 text-lg text-ink-2">
            ¿Algo no funciona como esperabas? Aquí están las respuestas a lo que más nos preguntan. Si no
            encuentras la tuya, escríbenos y te ayudamos.
          </p>
          <a href={mail} className="lift mt-8 inline-flex h-12 items-center rounded-full bg-brand px-6 font-semibold text-on-brand">
            Escribir a {site.email}
          </a>
          <p className="mt-3 text-sm text-ink-3">
            Cuéntanos qué pasó, el modelo de tu iPhone y tu versión de iOS. Así lo resolvemos más rápido.
          </p>

          <nav aria-label="Temas" className="mt-10 flex flex-wrap gap-2 text-sm lg:flex-col lg:items-start">
            {[["apple-pay", "Apple Pay"], ["cuenta", "Tu cuenta y tus datos"], ["avisos", "Avisos"], ["preguntas", "Preguntas frecuentes"]].map(([id, label]) => (
              <a key={id} href={`#${id}`} className="surface rounded-full px-4 py-2 font-semibold text-ink-2 hover:text-ink">{label}</a>
            ))}
          </nav>
        </header>

        <div className="space-y-16 lg:col-span-8">
          <Topic id="apple-pay" title="El registro con Apple Pay">
            <p>
              Se conecta desde la app, en <b>Ajustes › Apple Pay</b>. Son tres pasos: agregar el atajo
              <b> Kipo - Pay</b>, encender la automatización en <b>Atajos › Biblioteca › Automatización</b> y
              probarlo una vez.
            </p>
            <p><b>Si un pago no aparece en Kipo,</b> revisa esto:</p>
            <ul className="list-disc space-y-2 pl-5">
              <li>Que haya sido un pago sin contacto con tu iPhone o tu Apple Watch. Las compras en línea o con la tarjeta física no llegan solas.</li>
              <li>Que la automatización siga encendida en la app Atajos.</li>
              <li>Que tuvieras buena señal al pagar: sin ella, Apple Pay puede no mandar el pago o mandarlo sin el monto.</li>
              <li>Que las notificaciones de Kipo estén activas en Ajustes del iPhone, para que veas el aviso.</li>
            </ul>
            <p>
              <b>En tu primer pago</b>, con el iPhone desbloqueado, iOS pregunta si Kipo puede ver la
              transacción. Hay que aceptarlo; solo pasa una vez.
            </p>
            <p>
              <b>Si te llega «Falta el monto»,</b> Apple Pay no mandó la cantidad, casi siempre por mala señal.
              Toca el aviso y escribe el monto. Si se te pasa, el pago te espera en Inicio hasta que lo completes.
            </p>
          </Topic>

          <Topic id="cuenta" title="Tu cuenta y tus datos">
            <p>
              <b>Cambiar de iPhone.</b> Entra con la misma cuenta de Apple o Google y tus datos regresan. Si
              el iPhone nuevo no tiene tu Llavero de iCloud, Kipo te pedirá tu código de recuperación.
            </p>
            <p>
              <b>Tu código de recuperación.</b> Guárdalo en un lugar seguro. Tus datos se cifran con una llave
              que solo tú tienes, así que nosotros no podemos recuperarla por ti.
            </p>
            <p>
              <b>Exportar tus movimientos.</b> En <b>Ajustes › Exportar movimientos</b> descargas un archivo
              CSV que abres en Numbers, Excel o Google Sheets.
            </p>
            <p>
              <b>Bloquear Kipo.</b> En <b>Ajustes › privacidad</b> enciendes el bloqueo con Face ID, Touch ID o el
              código de tu iPhone.
            </p>
            <p>
              <b>Borrar tu cuenta.</b> En <b>Ajustes</b>, toca tu correo y luego <b>Borrar mi cuenta</b>. Se borran tu cuenta y
              todos tus movimientos, tarjetas, límites, deudas y el progreso de tu Kipo. Te pediremos
              confirmar con tu cuenta y no se puede deshacer.
            </p>
            <p>
              Cómo cuidamos tu información está en el <Link href="/privacidad/" className="text-ink underline underline-offset-4">aviso de privacidad</Link>.
            </p>
          </Topic>

          <Topic id="avisos" title="Avisos">
            <p>
              Primero activa las notificaciones de Kipo en <b>Ajustes del iPhone › Notificaciones › Kipo</b>.
              Después eliges cuáles quieres en Kipo, en <b>Ajustes › avisos</b>: recordatorio de pago, qué
              tarjeta usar, límites y resumen mensual.
            </p>
            <p>
              <b>Recordatorios de tu Kipo.</b> Si un día no registras nada, puede escribirte a las 7 de la noche.
              Si no hubo movimientos, dilo ahí mismo y no cuenta como día perdido. Si pasan los días sin
              registrar, te escribe cada vez menos hasta que deja de hacerlo. Se apagan desde las notificaciones
              del iPhone.
            </p>
          </Topic>

          <section id="preguntas" className="scroll-mt-28">
            <h2 className="display text-3xl text-ink sm:text-4xl">Preguntas frecuentes</h2>
            <div className="mt-6"><Faq /></div>
          </section>
        </div>
      </div>
    </article>
  );
}
