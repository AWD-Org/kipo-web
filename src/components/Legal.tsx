import type { ReactNode } from "react";
import { site } from "@/lib/site";

/** Página legal: una columna para leer cómodo, títulos con aire y la fecha de actualización. */
export function LegalPage({ title, intro, children }: { title: string; intro: ReactNode; children: ReactNode }) {
  return (
    <article className="relative">
      <div aria-hidden className="mesh pointer-events-none absolute inset-x-0 top-0 h-[420px] opacity-55" />
      <div className="relative mx-auto max-w-2xl px-4 pb-24 pt-32 sm:px-8">
        <h1 className="display text-5xl sm:text-6xl">{title}</h1>
        <p className="mt-4 text-sm text-ink-3">Última actualización: {site.updated}</p>
        <div className="mt-8 text-lg text-ink-2">{intro}</div>
        <div className="legal mt-12 space-y-10 text-[17px] leading-relaxed text-ink-2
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
