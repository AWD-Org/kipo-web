"use client";

import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import type { PointerEvent, ReactNode } from "react";

type Props = {
  /** Captura de la app (claro y, si hay, oscuro). Sin `light`, la pantalla es `screen`. */
  light?: string;
  dark?: string;
  alt?: string;
  /** Pantalla hecha a mano (en vez de una captura). */
  screen?: ReactNode;
  /** Algo encima de la pantalla, en porcentajes de la captura (aros, animaciones). */
  overlay?: ReactNode;
  /** Giro de reposo en grados: el iPhone se ve de lado, en 3D. */
  rest?: { x: number; y: number };
  /** Se inclina con el puntero. */
  tilt?: boolean;
  priority?: boolean;
  className?: string;
};

/**
 * iPhone con una captura real de Kipo, en perspectiva. Se inclina con el puntero y regresa con
 * un spring. El marco es CSS: bisel grafito, canto con grosor y un reflejo diagonal.
 */
export function Phone({ light, dark, alt = "", screen, overlay, rest = { x: 6, y: -16 }, tilt = true,
                        priority, className = "" }: Props) {
  const reduce = useReducedMotion();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const spring = { stiffness: 120, damping: 18, mass: 0.6 };
  const rotateY = useSpring(useTransform(px, (v) => rest.y + v * 14), spring);
  const rotateX = useSpring(useTransform(py, (v) => rest.x - v * 10), spring);
  const still = reduce || !tilt;

  function onMove(e: PointerEvent<HTMLDivElement>) {
    if (still || e.pointerType === "touch") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  }

  return (
    <div className={`[perspective:1800px] ${className}`} onPointerMove={onMove}
         onPointerLeave={() => { px.set(0); py.set(0); }}>
      <motion.div style={{ rotateX: still ? rest.x : rotateX, rotateY: still ? rest.y : rotateY,
                           transformStyle: "preserve-3d" }}
                  className="relative mx-auto aspect-[1320/2868] w-full">
        {/* Canto: capas detrás que dan grosor al girar. */}
        {[6, 4, 2].map((z) => (
          <div key={z} aria-hidden className="absolute inset-0 rounded-[15%/7%] bg-[#2c2c2e]"
               style={{ transform: `translateZ(-${z}px)` }} />
        ))}
        <div className="absolute inset-0 rounded-[15%/7%] bg-[#1c1c1e] p-[3.2%] shadow-[0_40px_80px_-30px_rgb(0_0_0/0.45),0_18px_36px_-18px_rgb(0_0_0/0.35)] ring-1 ring-white/10">
          <div className="relative h-full w-full overflow-hidden rounded-[12.5%/5.8%] bg-black">
            {light ? (
              <>
                <Image src={light} alt={alt} fill priority={priority} sizes="(max-width: 768px) 70vw, 380px"
                       className={dark ? "object-cover [[data-theme=dark]_&]:opacity-0" : "object-cover"} />
                {dark && (
                  <Image src={dark} alt="" aria-hidden fill sizes="(max-width: 768px) 70vw, 380px"
                         className="object-cover opacity-0 [[data-theme=dark]_&]:opacity-100" />
                )}
              </>
            ) : screen}
            {overlay}
            {/* Reflejo del vidrio. */}
            <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgb(255_255_255/0.22)_0%,transparent_32%,transparent_70%,rgb(255_255_255/0.06)_100%)]" />
          </div>
        </div>
      </motion.div>
    </div>
  );
}

/**
 * Foco sobre una zona de la captura: el resto de la pantalla se oscurece y, al llegar, un toque
 * se expande desde el centro, como el dedo sobre el botón. Valores en % del ancho y alto de la pantalla.
 */
export function Spot({ x, y, w, h, tap }: { x: number; y: number; w: number; h: number; tap?: number }) {
  const spring = { type: "spring", stiffness: 140, damping: 22 } as const;
  return (
    <>
      <motion.span aria-hidden className="pointer-events-none absolute rounded-full shadow-[0_0_0_200vmax_rgb(10_10_20/0.42)] ring-[1.5px] ring-white/80"
                   initial={false}
                   animate={{ left: `${x - w / 2}%`, top: `${y - h / 2}%`, width: `${w}%`, height: `${h}%` }}
                   transition={spring} />
      <motion.span key={tap} aria-hidden className="pointer-events-none absolute aspect-square w-[11%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/70"
                   style={{ left: `${x}%`, top: `${y}%` }}
                   initial={{ scale: 0.3, opacity: 0 }} animate={{ scale: [0.3, 0.9, 1.6], opacity: [0, 0.75, 0] }}
                   transition={{ duration: 0.9, delay: 0.35, ease: "easeOut" }} />
    </>
  );
}
