"use client";

import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { haptic } from "@/lib/haptics";
import { scrollToY } from "./Motion";
import { Kipo, type KipoPlant, type KipoStage } from "./Kipo";
import { CELEBRATION_ORIGIN, CELEBRATIONS, celebrationFor, DropIcon } from "./KipoPet";

const STEPS: { stage: KipoStage; name: string; title: string; body: string; mood: "normal" | "happy" }[] = [
  { stage: "seed", name: "semilla", mood: "normal", title: "Empieza como semilla.",
    body: "Al abrir Kipo eliges tu planta y la siembras. Desde ahí, cómo crece depende de ti." },
  { stage: "sprout", name: "brote", mood: "happy", title: "Registrar es agua.",
    body: "Cada día que anotas un gasto o un ingreso, a mano o con Apple Pay, Kipo recibe agua." },
  { stage: "seedling", name: "plántula", mood: "happy", title: "Ir a buen ritmo es sol.",
    body: "Si tu gasto del mes va dentro de tu límite, ese día también recibe sol." },
  { stage: "growing", name: "rizo alto", mood: "happy", title: "Pagar a tiempo es abono.",
    body: "Liquidar tu tarjeta antes de la fecha límite, cobrar o saldar una deuda le da un empujón extra." },
  { stage: "bloom", name: "flor", mood: "happy", title: "Y florece.",
    body: "En flor sigue juntando flores. Si lo descuidas, tiene sed, pero no se muere: se recupera contigo." },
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

  /** Al tocar una etapa, baja (o sube) justo a la mitad de su tramo de scroll. */
  function goTo(i: number) {
    const el = ref.current;
    if (!el) return;
    haptic("selection");
    const top = el.getBoundingClientRect().top + window.scrollY;
    const range = el.offsetHeight - window.innerHeight;
    scrollToY(top + range * ((i + 0.5) / STEPS.length));
  }

  const step = STEPS[index];
  const dropKind = index === 1 ? "water" : index === 2 ? "sun" : "leaf";
  return (
    <div ref={ref} style={{ height: `${STEPS.length * 55}vh` }} className="relative">
      <div className="sticky top-0 flex h-svh items-center overflow-hidden">
        <div aria-hidden className="mesh mesh-soft pointer-events-none absolute inset-0 opacity-80" />
        <div className="relative mx-auto flex w-full max-w-3xl flex-col items-center px-4 text-center sm:px-8">
          <h2 className="display text-[clamp(2.6rem,5vw,4.25rem)]">Kipo crece contigo.</h2>
          <motion.div key={step.stage} className="relative mt-4" initial={{ scale: 0.92, y: 10 }} animate={{ scale: 1, y: 0 }}
                      transition={{ type: "spring", stiffness: 200, damping: 14 }}>
            {/* Lo que cae sobre Kipo en cada etapa: agua, sol u hoja, como en la app. */}
            {index > 0 && (
              <motion.span aria-hidden className="absolute left-1/2 top-0 -translate-x-1/2"
                           initial={{ y: -80, opacity: 0 }} animate={{ y: [-80, 40, 30], opacity: [0, 1, 0] }}
                           transition={{ duration: 1.2, ease: "easeOut" }}>
                <DropIcon kind={dropKind} />
              </motion.span>
            )}
            {/* Le cayó algo bueno y lo festeja: agua → trago, sol → temblor, hoja → estirón. */}
            <motion.div style={CELEBRATION_ORIGIN} animate={index > 0 ? CELEBRATIONS[celebrationFor(dropKind)].animate : undefined}
                        transition={{ ...CELEBRATIONS[celebrationFor(dropKind)].transition, delay: 0.75 }}>
              <Kipo stage={step.stage} mood={step.mood} className="w-44 text-ink sm:w-64" />
            </motion.div>
          </motion.div>
          <div className="mt-6 min-h-32" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.div key={step.stage} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -12 }} transition={{ type: "spring", stiffness: 260, damping: 28 }}>
                <h3 className="display text-3xl sm:text-4xl">{step.title}</h3>
                <p className="mx-auto mt-3 max-w-md text-lg text-ink-2">{step.body}</p>
              </motion.div>
            </AnimatePresence>
          </div>
          {/* Avance: una etapa por punto, con su nombre. */}
          <ol className="mt-6 flex flex-wrap justify-center gap-2" aria-label="Etapas de Kipo">
            {STEPS.map((s, i) => (
              <li key={s.stage}>
                <button type="button" onClick={() => goTo(i)} aria-current={i === index ? "step" : undefined}
                        aria-label={`Ver la etapa ${s.name}`}
                        className={`rounded-full px-3 py-1.5 text-sm transition-[background-color,color,transform] duration-300 active:scale-95 ${i === index ? "bg-brand text-on-brand" : "glass text-ink-2 hover:text-ink"}`}>
                  {s.name}
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────── Elige tu Kipo ───────────────────────── */

const ORDER: KipoStage[] = ["seed", "sprout", "seedling", "growing", "bloom"];

const PLANTS: { plant: KipoPlant; name: string; tag: string; body: string; facts: string[]; tint: string }[] = [
  { plant: "desert", name: "Kipo de desierto", tag: "Sin presión",
    body: "Para quien va empezando o no quiere ser tan estricto. Perdona más y florece antes.",
    facts: ["Tiene sed a los 5 días sin registrar", "Florece en unas 5 semanas", "En flor: flor coral"],
    tint: "bg-[radial-gradient(120%_80%_at_50%_0%,var(--peach),transparent_70%)]" },
  { plant: "normal", name: "Kipo", tag: "Equilibrado",
    body: "Para crear el hábito sin presión extra. Es el que viene elegido al empezar.",
    facts: ["Tiene sed a los 3 días sin registrar", "Florece en unas 7 semanas", "En flor: flor lila"],
    tint: "bg-[radial-gradient(120%_80%_at_50%_0%,var(--mint),transparent_70%)]" },
  { plant: "water", name: "Kipo de agua", tag: "Control total",
    body: "Para quien le gusta llevar todo al día. Pide registrar diario y no pasarte, y da más flores.",
    facts: ["Tiene sed al segundo día sin registrar", "Florece en unas 8 semanas", "En flor: loto rosa"],
    tint: "bg-[radial-gradient(120%_80%_at_50%_0%,color-mix(in_srgb,var(--water)_35%,transparent),transparent_70%)]" },
];

/** Las tres plantas. Al tocar una, le cae agua y crece una etapa, como en la app. */
export function Plants() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {PLANTS.map((p) => <PlantCard key={p.plant} {...p} />)}
    </div>
  );
}

function PlantCard({ plant, name, tag, body, facts, tint }: (typeof PLANTS)[number]) {
  const reduce = useReducedMotion();
  const [i, setI] = useState(2);
  const [drops, setDrops] = useState(0);
  const [happy, setHappy] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const stage = ORDER[i];
  // Al desierto le cae sol; a las demás, agua.
  const gift = plant === "desert" ? "sun" : "water";
  function water() {
    const next = (i + 1) % ORDER.length;
    haptic(ORDER[next] === "bloom" ? "success" : "light");
    setI(next);
    setDrops((n) => n + 1);
    // Le cayó agua o sol: se pone contento un rato y luego vuelve a su cara.
    setHappy(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setHappy(false), 1800);
  }
  return (
    <article className="surface relative flex flex-col overflow-hidden rounded-[32px] p-7">
      <div aria-hidden className={`pointer-events-none absolute inset-0 ${tint}`} />
      <button type="button" onClick={water} aria-label={`${name}, ${STEPS[i].name}. Tócalo para que crezca.`}
              className="group relative mx-auto mt-2 block w-40 rounded-[40%] text-ink">
        <AnimatePresence>
          {drops > 0 && !reduce && (
            <motion.span key={drops} aria-hidden className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2"
                         initial={{ y: -50, opacity: 0 }} animate={{ y: [-50, 20, 14], opacity: [0, 1, 0] }}
                         transition={{ duration: 0.9, ease: "easeOut" }}>
              <DropIcon kind={gift} />
            </motion.span>
          )}
        </AnimatePresence>
        <motion.span key={`k-${drops}`} className="block"
                     animate={reduce || drops === 0 ? undefined : { y: [0, -10, 0, -3, 0], scaleY: [1, 1.04, 0.95, 1.02, 1] }}
                     transition={{ duration: 0.7, ease: "easeOut" }}>
          <motion.span className="block" style={CELEBRATION_ORIGIN}
                       animate={reduce || drops === 0 ? undefined : CELEBRATIONS[celebrationFor(gift)].animate}
                       transition={{ ...CELEBRATIONS[celebrationFor(gift)].transition, delay: 0.5 }}>
            <Kipo plant={plant} stage={stage} mood={happy || stage === "bloom" ? "happy" : "normal"} className="w-full" title={name} />
          </motion.span>
        </motion.span>
      </button>
      <p className="relative mt-2 text-center text-sm text-ink-3">{STEPS[i].name} · tócalo</p>
      <div className="relative mt-6">
        <p className="text-sm font-semibold text-ink-2">{tag}</p>
        <h3 className="display mt-1 text-3xl">{name}</h3>
        <p className="mt-3 text-ink-2">{body}</p>
        <ul className="mt-5 space-y-2 text-sm">
          {facts.map((f) => (
            <li key={f} className="flex items-center gap-2">
              <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-[var(--ink-3)]" />{f}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
