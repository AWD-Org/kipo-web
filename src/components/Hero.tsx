"use client";

import { motion, useReducedMotion } from "motion/react";
import { useRef } from "react";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { DropIcon, KipoPet } from "./KipoPet";
import { Phone } from "./Phone";

/**
 * El iPhone de la portada: entra girando, Kipo se asoma encima (y reacciona si lo tocas) y unas
 * piezas de vidrio flotan alrededor. Al bajar, el iPhone se inclina y se aleja un poco.
 */
export function HeroVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useGSAP(() => {
    if (prefersReducedMotion() || !ref.current) return;
    gsap.to(ref.current, {
      yPercent: 12, rotate: 4, scale: 0.94, ease: "none",
      scrollTrigger: { trigger: ref.current, start: "top 20%", end: "bottom top", scrub: true },
    });
  }, { scope: ref });

  const pop = (delay: number) => (reduce ? {} : {
    initial: { opacity: 0, scale: 0.8, y: 20 },
    animate: { opacity: 1, scale: 1, y: 0 },
    transition: { type: "spring" as const, stiffness: 180, damping: 18, delay },
  });

  return (
    <div ref={ref} className="relative mx-auto mt-24 w-[min(64vw,300px)] md:mt-16">
      <motion.div {...(reduce ? {} : { initial: { opacity: 0, y: 80, rotate: -6 }, animate: { opacity: 1, y: 0, rotate: 0 },
                                        transition: { type: "spring", stiffness: 70, damping: 16, delay: 0.15 } })}>
        <Phone light="/screens/home-light.jpg" dark="/screens/home-dark.jpg" priority
               alt="Inicio de Kipo: lo gastado en noviembre, MXN 6,957.18, cuánto queda al día, lo que hay por pagar y la tarjeta que conviene usar hoy." />
      </motion.div>

      <motion.div className="absolute -top-[21%] left-[50%] z-20 w-[42%] -translate-x-1/2" {...pop(0.7)}>
        <KipoPet stage="seedling" label="Kipo se asoma. Tócalo." />
      </motion.div>

      <motion.div className="absolute -left-[14%] top-[30%] z-20 md:-left-[30%]" {...pop(1.0)}>
        <div className="glass float flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium shadow-[0_16px_30px_-18px_rgb(0_0_0/0.4)]">
          <span className="size-5"><DropIcon kind="water" /></span> agua de hoy
        </div>
      </motion.div>

      <motion.div className="absolute -right-[12%] top-[56%] z-20 md:-right-[26%]" {...pop(1.2)}>
        <div className="glass float-slow rounded-[22px] px-4 py-3 shadow-[0_16px_30px_-18px_rgb(0_0_0/0.4)]">
          <p className="text-xs text-ink-2">usa hoy</p>
          <p className="display text-lg">BBVA Azul</p>
        </div>
      </motion.div>

      <motion.div className="absolute -left-[10%] bottom-[8%] z-20 md:-left-[20%]" {...pop(1.4)}>
        <div className="glass float rounded-full px-4 py-2.5 text-sm font-medium shadow-[0_16px_30px_-18px_rgb(0_0_0/0.4)]">
          <span className="text-ink-2">te quedan</span> MXN 3,680 al día
        </div>
      </motion.div>
    </div>
  );
}
