import type { Metadata } from "next";
import Link from "next/link";
import { Kipo } from "@/components/Kipo";

export const metadata: Metadata = {
  title: "Página no encontrada",
  robots: { index: false, follow: true },
};

/** 404 con la marca: Kipo sorprendido y un camino de regreso. */
export default function NotFound() {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="mesh pointer-events-none absolute inset-x-0 top-0 h-[420px] opacity-55" />
      <div className="relative mx-auto flex min-h-[80svh] max-w-2xl flex-col items-center justify-center px-3 py-32 text-center sm:px-4">
        <Kipo stage="sprout" mood="surprised" className="w-32 text-ink" title="Kipo sorprendido" />
        <h1 className="display mt-8 text-5xl sm:text-6xl">Esta página no existe.</h1>
        <p className="mt-4 text-lg text-ink-2">Puede que el enlace esté mal escrito o que la página se haya movido.</p>
        <Link href="/" className="lift mt-10 inline-flex h-12 items-center rounded-full bg-brand px-6 font-semibold text-on-brand">
          Ir al inicio
        </Link>
      </div>
    </section>
  );
}
