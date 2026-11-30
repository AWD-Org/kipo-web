import type { ReactNode } from "react";
import { site } from "@/lib/site";

/**
 * Página legal al ancho del sitio, alineada con el logo: en escritorio el título y la entrada
 * quedan fijos a la izquierda y el texto corre a la derecha; en celular va todo en una columna.
 */
export function LegalPage({ title, intro, children }: { title: string; intro: ReactNode; children: ReactNode }) {
  return (
    <article className="relative">
      <div aria-hidden className="mesh pointer-events-none absolute inset-x-0 top-0 h-[420px] opacity-55" />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-3 pb-24 pt-32 sm:px-4 lg:grid-cols-12 lg:gap-16">
        <header className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
          <h1 className="display text-5xl sm:text-6xl">{title}</h1>
          <p className="mt-4 text-sm text-ink-3">Última actualización: {site.updated}</p>
          <div className="mt-8 text-lg text-ink-2">{intro}</div>
        </header>
        <div className="legal space-y-10 lg:col-span-8 text-[17px] leading-relaxed text-ink-2
                        [&_h2]:display [&_h2]:mb-3 [&_h2]:text-2xl [&_h2]:text-ink
                        [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5
                        [&_p+p]:mt-3 [&_strong]:font-semibold [&_strong]:text-ink
                        [&_a]:text-ink [&_a]:underline [&_a]:underline-offset-4">
          {children}
        </div>
      </div>
    </article>
  );
}

export function Contact() {
  return <a href={`mailto:${site.email}`}>{site.email}</a>;
}
