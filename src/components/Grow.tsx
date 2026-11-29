"use client";

import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { useRef, useState } from "react";
import { Kipo, type KipoStage } from "./Kipo";
import { DropIcon } from "./KipoPet";

const STEPS: { stage: KipoStage; name: string; title: string; body: string; mood: "normal" | "happy" }[] = [
  { stage: "seed", name: "semilla", mood: "normal", title: "Empieza como semilla.",
    body: "Eliges a tu Kipo cuando abres la app: desierto, normal o agua, según cuánto quieras cuidarlo." },
  { stage: "sprout", name: "brote", mood: "normal", title: "Registrar es agua.",
    body: "Cada gasto o ingreso que anotas, a mano o con Apple Pay, es agua para ese día." },
  { stage: "seedling", name: "plántula", mood: "happy", title: "Ir a buen ritmo es sol.",
    body: "Si tu gasto del mes va dentro de tu límite, Kipo recibe sol." },
  { stage: "growing", name: "rizo alto", mood: "happy", title: "Pagar a tiempo es abono.",
    body: "Liquidar tu tarjeta antes de la fecha límite, cobrar o saldar una deuda lo hace crecer más rápido." },
  { stage: "bloom", name: "flor", mood: "happy", title: "Y florece.",
    body: "En flor sigue juntando flores. Si un día lo descuidas, Kipo tiene sed: no se muere, se recupera contigo." },
];

/**
 * El elemento firma: Kipo crece de semilla a flor mientras bajas, igual que en la app cuando
 * cuidas tu dinero. Con Reducir movimiento se ve como una lista, sin fijar la pantalla.
 */
export function Grow() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setIndex(Math.min(STEPS.length - 1, Math.max(0, Math.floor(v * STEPS.length))));
  });

  if (reduce) {
    return (
      <div className="mx-auto grid max-w-6xl gap-16 px-4 py-24 sm:px-8">
        {STEPS.map((s) => (
          <div key={s.stage} className="grid items-center gap-8 sm:grid-cols-[200px_1fr]">
            <Kipo stage={s.stage} mood={s.mood} animated={false} className="w-40 text-ink" />
            <div><h3 className="display text-4xl">{s.title}</h3><p className="mt-3 max-w-md text-lg text-ink-2">{s.body}</p></div>
          </div>
        ))}
      </div>
    );
  }

  const step = STEPS[index];
  return (
    <div ref={ref} style={{ height: `${STEPS.length * 85}vh` }} className="relative">
      <div className="sticky top-0 flex h-svh items-center overflow-hidden">
        <div aria-hidden className="mesh mesh-soft pointer-events-none absolute inset-0 opacity-80" />
        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 px-4 sm:px-8 md:grid-cols-2">
          <div className="relative order-2 md:order-1">
            <h2 className="display text-[clamp(2.8rem,6vw,5.5rem)]">Kipo crece contigo.</h2>
            <div className="mt-10 min-h-44" aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.div key={step.stage} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -12 }} transition={{ type: "spring", stiffness: 260, damping: 28 }}>
                  <h3 className="display text-3xl sm:text-4xl">{step.title}</h3>
                  <p className="mt-3 max-w-md text-lg text-ink-2">{step.body}</p>
                </motion.div>
              </AnimatePresence>
            </div>
            {/* Avance: cinco puntos, uno por etapa, con su nombre. */}
            <ol className="mt-8 flex flex-wrap gap-2" aria-label="Etapas de Kipo">
              {STEPS.map((s, i) => (
                <li key={s.stage}
                    className={`rounded-full px-3 py-1.5 text-sm transition-colors ${i === index ? "bg-brand text-on-brand" : "glass text-ink-2"}`}
                    aria-current={i === index ? "step" : undefined}>
                  {s.name}
                </li>
              ))}
            </ol>
          </div>
          <div className="order-1 flex justify-center md:order-2">
            <motion.div key={step.stage} className="relative" initial={{ scale: 0.92, y: 10 }} animate={{ scale: 1, y: 0 }}
                        transition={{ type: "spring", stiffness: 200, damping: 14 }}>
              {/* Lo que cae sobre Kipo en cada etapa: agua, sol u hoja, como en la app. */}
              {index > 0 && (
                <motion.span aria-hidden className="absolute left-1/2 top-0 -translate-x-1/2"
                             initial={{ y: -80, opacity: 0 }} animate={{ y: [-80, 40, 30], opacity: [0, 1, 0] }}
                             transition={{ duration: 1.2, ease: "easeOut" }}>
                  <DropIcon kind={index === 1 ? "water" : index === 2 ? "sun" : "leaf"} />
                </motion.span>
              )}
              <Kipo stage={step.stage} mood={step.mood} className="w-56 text-ink sm:w-96" />
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
