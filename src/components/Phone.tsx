"use client";

import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import type { PointerEvent, ReactNode } from "react";

type Props = {
  light: string;
  dark?: string;
  alt: string;
  /** Giro de reposo en grados: el iPhone se ve de lado, en 3D. */
  rest?: { x: number; y: number };
  priority?: boolean;
  className?: string;
  children?: ReactNode;
};

/**
 * iPhone con una captura real de Kipo, en perspectiva. Se inclina con el puntero y regresa con
 * un spring. El marco es CSS: bisel grafito, canto con grosor y un reflejo diagonal.
 */
export function Phone({ light, dark, alt, rest = { x: 6, y: -16 }, priority, className = "", children }: Props) {
  const reduce = useReducedMotion();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const spring = { stiffness: 120, damping: 18, mass: 0.6 };
  const rotateY = useSpring(useTransform(px, (v) => rest.y + v * 14), spring);
  const rotateX = useSpring(useTransform(py, (v) => rest.x - v * 10), spring);

  function onMove(e: PointerEvent<HTMLDivElement>) {
    if (reduce || e.pointerType === "touch") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  }

  return (
    <div className={`[perspective:1800px] ${className}`} onPointerMove={onMove}
         onPointerLeave={() => { px.set(0); py.set(0); }}>
      <motion.div style={{ rotateX: reduce ? rest.x : rotateX, rotateY: reduce ? rest.y : rotateY,
                           transformStyle: "preserve-3d" }}
                  className="relative mx-auto aspect-[1320/2868] w-full">
        {/* Canto: capas detrás que dan grosor al girar. */}
        {[6, 4, 2].map((z) => (
          <div key={z} aria-hidden className="absolute inset-0 rounded-[15%/7%] bg-[#2c2c2e]"
               style={{ transform: `translateZ(-${z}px)` }} />
        ))}
        <div className="absolute inset-0 rounded-[15%/7%] bg-[#1c1c1e] p-[3.2%] shadow-[0_40px_80px_-30px_rgb(0_0_0/0.45),0_18px_36px_-18px_rgb(0_0_0/0.35)] ring-1 ring-white/10">
          <div className="relative h-full w-full overflow-hidden rounded-[12.5%/5.8%] bg-black">
            <Image src={light} alt={alt} fill priority={priority} sizes="(max-width: 768px) 70vw, 380px"
                   className={dark ? "object-cover [[data-theme=dark]_&]:opacity-0" : "object-cover"} />
            {dark && (
              <Image src={dark} alt="" aria-hidden fill sizes="(max-width: 768px) 70vw, 380px"
                     className="object-cover opacity-0 [[data-theme=dark]_&]:opacity-100" />
            )}
            {/* Reflejo del vidrio. */}
            <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgb(255_255_255/0.22)_0%,transparent_32%,transparent_70%,rgb(255_255_255/0.06)_100%)]" />
          </div>
        </div>
        {children}
      </motion.div>
    </div>
  );
}
