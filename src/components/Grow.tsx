"use client";

import { AnimatePresence, motion, type MotionValue, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { haptic } from "@/lib/haptics";
import { scrollToY } from "./Motion";
import { Kipo, type KipoPlant, type KipoStage } from "./Kipo";
import { CELEBRATION_ORIGIN, CELEBRATIONS, celebrationFor, DropIcon } from "./KipoPet";

const STEPS: { stage: KipoStage; name: string; title: string; body: string; mood: "normal" | "happy" }[] = [
  { stage: "seed", name: "semilla", mood: "normal", title: "Empieza como semilla.",
    body: "Eliges tu planta al abrir la app. A partir de ahí, crece según cómo cuides tu dinero." },
  { stage: "sprout", name: "brote", mood: "happy", title: "Registrar es agua.",
    body: "Cada día que anotas un gasto o un ingreso, a mano o con Apple Pay, recibe agua." },
  { stage: "seedling", name: "plántula", mood: "happy", title: "Ir a buen ritmo es sol.",
    body: "Si tu gasto va dentro del límite del mes, ese día también recibe sol." },
  { stage: "growing", name: "creciendo", mood: "happy", title: "Pagar a tiempo son vitaminas.",
    body: "Pagar tu tarjeta antes de la fecha límite o saldar una deuda le da un empujón." },
  { stage: "bloom", name: "flor", mood: "happy", title: "Y florece.",
    body: "Ya en flor, sigue sumando flores. Si lo descuidas deja de crecer, pero vuelve a crecer en cuanto regresas." },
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
  // Suaviza los saltos de la rueda del mouse.
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 });
  useMotionValueEvent(progress, "change", (v) => {
    setIndex(Math.min(STEPS.length - 1, Math.max(0, Math.floor(v * STEPS.length))));
  });

  if (reduce) {
    return (
      <div className="mx-auto grid max-w-7xl gap-16 px-3 py-24 sm:px-4">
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

  return (
    <div ref={ref} style={{ height: `${STEPS.length * 55}vh` }} className="relative">
      <div className="sticky top-0 flex h-svh items-center overflow-hidden">
        <div aria-hidden className="mesh mesh-soft pointer-events-none absolute inset-0 opacity-80" />
        <div className="relative mx-auto flex w-full max-w-3xl flex-col items-center px-3 text-center sm:px-4">
          <h2 className="display text-[clamp(2.6rem,5vw,4.25rem)]">Kipo crece contigo.</h2>
          {/* Todas las etapas van encimadas y el scroll las funde: Kipo crece sin saltos. */}
          <div className="mt-4 grid justify-items-center">
            {STEPS.map((s, i) => <StageLayer key={s.stage} progress={progress} i={i} active={i === index} />)}
          </div>
          <div className="mt-6 grid min-h-32 w-full">
            {STEPS.map((s, i) => <TextLayer key={s.stage} progress={progress} i={i} active={i === index} />)}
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

type LayerProps = { progress: MotionValue<number>; i: number; active: boolean };

/** Cuánto se ve la etapa `i`: `gap` separa la salida de una y la entrada de la siguiente. */
function useLayer(progress: MotionValue<number>, i: number, fade: number, gap: number) {
  const n = STEPS.length, from = i / n, to = (i + 1) / n;
  return useTransform(progress, [from + gap - fade, from + gap, to - gap, to - gap + fade],
                      [i === 0 ? 1 : 0, 1, 1, i === n - 1 ? 1 : 0]);
}

function StageLayer({ progress, i, active }: LayerProps) {
  const opacity = useLayer(progress, i, 0.04, 0.02);
  const s = STEPS[i];
  return (
    <motion.div style={{ opacity }} aria-hidden={!active} className="will-change-[opacity] [grid-area:1/1]">
      <Kipo stage={s.stage} mood={s.mood} animated={active} className="w-44 text-ink sm:w-64" />
    </motion.div>
  );
}

function TextLayer({ progress, i, active }: LayerProps) {
  const opacity = useLayer(progress, i, 0.035, 0.035);
  const y = useTransform(progress, [i / STEPS.length, (i + 1) / STEPS.length], [i === 0 ? 0 : 14, i === STEPS.length - 1 ? 0 : -14]);
  const s = STEPS[i];
  return (
    <motion.div style={{ opacity, y }} aria-hidden={!active} className="will-change-[opacity] [grid-area:1/1]">
      <h3 className="display text-3xl sm:text-4xl">{s.title}</h3>
      <p className="mx-auto mt-3 max-w-md text-lg text-ink-2">{s.body}</p>
    </motion.div>
  );
}

/* ───────────────────────── Elige tu Kipo ───────────────────────── */

const ORDER: KipoStage[] = ["seed", "sprout", "seedling", "growing", "bloom"];

const PLANTS: { plant: KipoPlant; name: string; tag: string; body: string; facts: string[]; tint: string }[] = [
  { plant: "desert", name: "Kipo de desierto", tag: "Sin presión",
    body: "Para empezar con calma. Aguanta más días sin que registres y florece antes.",
    facts: ["Deja de crecer a los 5 días sin registrar", "Florece en unas 5 semanas", "En flor: flor coral"],
    tint: "bg-[radial-gradient(120%_80%_at_50%_0%,var(--peach),transparent_70%)]" },
  { plant: "normal", name: "Kipo", tag: "Equilibrado",
    body: "Para crear el hábito sin exigirte de más. Es el que viene elegido al empezar.",
    facts: ["Deja de crecer a los 3 días sin registrar", "Florece en unas 7 semanas", "En flor: flor lila"],
    tint: "bg-[radial-gradient(120%_80%_at_50%_0%,var(--mint),transparent_70%)]" },
  { plant: "water", name: "Kipo de agua", tag: "Control total",
    body: "Para quien registra todos los días. Pide más constancia y a cambio da más flores.",
    facts: ["Deja de crecer al segundo día sin registrar", "Florece en unas 8 semanas", "En flor: loto rosa"],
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
