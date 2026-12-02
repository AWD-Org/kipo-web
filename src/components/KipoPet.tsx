"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { haptic } from "@/lib/haptics";
import { Kipo, type KipoMood, type KipoStage } from "./Kipo";

type Drop = { id: number; kind: "water" | "sun" | "leaf" };

/**
 * Cómo festeja Kipo lo que le cae, igual que en la app (nunca se sorprende):
 * agua → se la toma de un trago, sol → tiembla de emoción, hoja (vitaminas) → se estira con el empujón.
 */
export type Celebration = "gulp" | "shiver" | "spurt";
export const celebrationFor = (kind: Drop["kind"]): Celebration =>
  kind === "water" ? "gulp" : kind === "sun" ? "shiver" : "spurt";
export const CELEBRATIONS = {
  gulp: { animate: { scaleY: [1, 0.86, 1.08, 0.97, 1], scaleX: [1, 1.1, 0.95, 1.02, 1] },
          transition: { duration: 0.48, ease: "easeInOut" as const } },
  shiver: { animate: { rotate: [0, -4, 4, -3.5, 3.5, -2.5, 2.5, -1.2, 0] },
            transition: { duration: 0.4, ease: "linear" as const } },
  spurt: { animate: { scaleY: [1, 1.14, 1.14, 0.96, 1], scaleX: [1, 0.94, 0.94, 1.03, 1] },
           transition: { duration: 0.65, times: [0, 0.34, 0.57, 0.75, 1], ease: "easeOut" as const } },
};
/** Todo el festejo sale desde la base de Kipo. */
export const CELEBRATION_ORIGIN = { originX: 0.5, originY: 1 };

/**
 * Kipo de mascota: sus ojos siguen al cursor, al pasar encima te mira atento y al tocarlo brinca
 * y le cae algo encima (agua, sol u hoja), como sus reacciones en la app.
 */
export function KipoPet({ stage = "seedling", className = "", label = "Kipo. Tócalo." }: {
  stage?: KipoStage; className?: string; label?: string;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();
  const [look, setLook] = useState({ x: 0, y: 0 });
  const [hover, setHover] = useState(false);
  const [mood, setMood] = useState<KipoMood | null>(null);
  const [drops, setDrops] = useState<Drop[]>([]);
  const [jumps, setJumps] = useState(0);
  const [last, setLast] = useState<Drop["kind"]>("water");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    if (reduce) return;
    const onMove = (e: PointerEvent) => {
      const r = ref.current?.getBoundingClientRect();
      if (!r) return;
      const x = (e.clientX - (r.left + r.width / 2)) / (window.innerWidth / 2);
      const y = (e.clientY - (r.top + r.height * 0.75)) / (window.innerHeight / 2);
      setLook({ x: Math.max(-1, Math.min(1, x)), y: Math.max(-1, Math.min(1, y)) });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduce]);

  useEffect(() => () => clearTimeout(timer.current), []);

  function poke() {
    const kinds: Drop["kind"][] = ["water", "sun", "leaf"];
    const kind = kinds[jumps % kinds.length];
    haptic(kind === "sun" ? "success" : "medium");
    const id = Date.now();
    setDrops((d) => [...d, { id, kind }]);
    setJumps((n) => n + 1);
    // Todo lo que le cae lo hace crecer: se pone contento y lo festeja a su manera.
    setMood("happy");
    setLast(kind);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMood(null), 1600);
    setTimeout(() => setDrops((d) => d.filter((x) => x.id !== id)), 1200);
  }

  const shown: KipoMood = mood ?? (hover ? "attentive" : "normal");
  return (
    <button ref={ref} type="button" onClick={poke} aria-label={label}
            onPointerEnter={() => setHover(true)} onPointerLeave={() => setHover(false)}
            className={`group relative block cursor-pointer rounded-[40%] text-ink ${className}`}>
      <AnimatePresence>
        {drops.map((d) => (
          <motion.span key={d.id} aria-hidden className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2"
                       initial={{ y: -60, opacity: 0, scale: 0.6 }}
                       animate={{ y: [-60, 30, 22], opacity: [0, 1, 0], scale: [0.6, 1, 0.8] }}
                       transition={{ duration: 1.1, ease: "easeOut" }}>
            <DropIcon kind={d.kind} />
          </motion.span>
        ))}
      </AnimatePresence>
      {/* Solo con el sol brinca antes de temblar; el trago y el estirón ya son el gesto. */}
      <motion.span key={jumps} className="block"
                   animate={reduce || jumps === 0 || celebrationFor(last) !== "shiver" ? undefined : { y: [0, -18, 0, -6, 0], scaleY: [1, 1.04, 0.94, 1.02, 1] }}
                   transition={{ duration: 0.7, ease: "easeOut" }}>
        <motion.span className="block" style={CELEBRATION_ORIGIN}
                     animate={reduce || jumps === 0 ? undefined : CELEBRATIONS[celebrationFor(last)].animate}
                     transition={{ ...CELEBRATIONS[celebrationFor(last)].transition, delay: celebrationFor(last) === "shiver" ? 0.7 : 0.45 }}>
          <Kipo stage={stage} mood={shown} look={look} className="w-full" />
        </motion.span>
      </motion.span>
    </button>
  );
}

export function DropIcon({ kind }: { kind: Drop["kind"] }) {
  if (kind === "water") return (
    <svg viewBox="0 0 24 24" className="size-8" fill="var(--water)" aria-hidden>
      <path d="M12 2.5c3.2 4.3 6.5 8.2 6.5 11.7A6.5 6.5 0 0 1 5.5 14.2C5.5 10.7 8.8 6.8 12 2.5Z" />
    </svg>
  );
  if (kind === "sun") return (
    <svg viewBox="0 0 24 24" className="size-9" stroke="var(--sun)" strokeWidth={2} strokeLinecap="round" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="4" fill="var(--sun)" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
        <line key={a} x1="12" y1="2.5" x2="12" y2="4.5" transform={`rotate(${a} 12 12)`} />
      ))}
    </svg>
  );
  return (
    <svg viewBox="0 0 24 24" className="size-8" fill="var(--positive)" aria-hidden>
      <path d="M5 19C5 10 11 5 20 4c-1 9-6 15-15 15Zm0 0 7-7" stroke="var(--bg)" strokeWidth={1.4} />
    </svg>
  );
}
