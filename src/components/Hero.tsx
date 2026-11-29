"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { Kipo, type KipoMood } from "./Kipo";
import { CELEBRATION_ORIGIN, CELEBRATIONS, celebrationFor, DropIcon } from "./KipoPet";
import { Phone } from "./Phone";

/**
 * El iPhone de la portada con Inicio. Kipo, dentro de la pantalla, está vivo: parpadea, se mece y
 * cada pocos segundos le cae agua o sol y reacciona, como en la app. Al bajar, el iPhone se aleja.
 */
export function HeroVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useGSAP(() => {
    if (prefersReducedMotion() || !ref.current) return;
    gsap.to(ref.current, {
      yPercent: 10, rotate: 3, scale: 0.95, ease: "none",
      scrollTrigger: { trigger: ref.current, start: "top 20%", end: "bottom top", scrub: true },
    });
  }, { scope: ref });

  return (
    <div ref={ref} className="relative mx-auto w-[min(66vw,320px)] md:w-full md:max-w-[320px]">
      <motion.div {...(reduce ? {} : { initial: { opacity: 0, y: 80, rotate: -6 }, animate: { opacity: 1, y: 0, rotate: 0 },
                                        transition: { type: "spring", stiffness: 70, damping: 16, delay: 0.15 } })}>
        <Phone light="/screens/home-light-nokipo.jpg" dark="/screens/home-dark-nokipo.jpg" priority overlay={<LiveKipo />}
               alt="Inicio de Kipo: Kipo contento, lo gastado en noviembre, MXN 6,957.18, cuánto queda al día, lo que hay por pagar y la tarjeta que conviene usar hoy." />
      </motion.div>
    </div>
  );
}

const CYCLE: { kind: "water" | "sun"; mood: KipoMood }[] = [
  { kind: "water", mood: "happy" },
  { kind: "sun", mood: "happy" },
];

/** Kipo vivo en el lugar donde está en Inicio (la captura va sin él). Coordenadas medidas en la captura. */
function LiveKipo() {
  const reduce = useReducedMotion();
  const [beat, setBeat] = useState(0);
  const [reacting, setReacting] = useState(false);

  useEffect(() => {
    if (reduce) return;
    let off: ReturnType<typeof setTimeout>;
    const id = setInterval(() => {
      setBeat((b) => b + 1);
      setReacting(true);
      off = setTimeout(() => setReacting(false), 1500);
    }, 4200);
    return () => { clearInterval(id); clearTimeout(off); };
  }, [reduce]);

  const step = CYCLE[beat % CYCLE.length];
  return (
    <>
      <div aria-hidden className="absolute left-[20%] top-[4.1%] w-[60.8%] text-ink">
        <AnimatePresence>
          {reacting && (
            <motion.span key={beat} className="absolute left-1/2 top-[22%] w-[13%] -translate-x-1/2"
                         initial={{ y: "-260%", opacity: 0 }} animate={{ y: ["-260%", "40%", "20%"], opacity: [0, 1, 0] }}
                         transition={{ duration: 1, ease: "easeOut" }}>
              <DropIcon kind={step.kind} />
            </motion.span>
          )}
        </AnimatePresence>
        {/* Con el sol brinca y tiembla; con el agua se la toma de un trago. */}
        <motion.div key={`jump-${beat}`} animate={reduce || beat === 0 || step.kind !== "sun" ? undefined : { y: [0, 0, -10, 0, -3, 0], scaleY: [1, 1, 1.05, 0.95, 1.02, 1] }}
                    transition={{ duration: 1.2, times: [0, 0.4, 0.55, 0.7, 0.85, 1] }}>
          <motion.div key={`party-${beat}`} style={CELEBRATION_ORIGIN}
                      animate={reduce || beat === 0 ? undefined : CELEBRATIONS[celebrationFor(step.kind)].animate}
                      transition={{ ...CELEBRATIONS[celebrationFor(step.kind)].transition, delay: step.kind === "sun" ? 1.2 : 0.6 }}>
            <Kipo stage="sprout" mood={reacting ? step.mood : "happy"} className="w-full" title="Kipo" />
          </motion.div>
        </motion.div>
      </div>
    </>
  );
}
