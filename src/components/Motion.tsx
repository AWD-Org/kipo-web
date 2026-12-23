"use client";

import { useRef, type ReactNode, type RefObject } from "react";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

/* El scroll es el del navegador, sin librerías: es el que mejor responde al trackpad y al dedo. */

/** Lleva la página a una altura con scroll suave. */
export function scrollToY(y: number) {
  window.scrollTo({ top: y, behavior: prefersReducedMotion() ? "auto" : "smooth" });
}

/** Título que sube y aparece en una sola pieza. Con Reducir movimiento sale tal cual. */
export function Reveal({ as = "h2", className = "", children }: {
  as?: "h1" | "h2" | "h3" | "p"; className?: string; children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    const el = ref.current;
    if (!el) return;
    el.style.visibility = "visible";
    if (prefersReducedMotion()) return;
    gsap.from(el, { y: 36, opacity: 0, duration: 1, ease: "power3.out",
                    scrollTrigger: { trigger: el, start: "top 92%", once: true } });
  }, { scope: ref });
  const Tag = as as "h2";
  return <Tag ref={ref as RefObject<HTMLHeadingElement>} className={`split ${className}`}>{children}</Tag>;
}

/** Aparece desde abajo al entrar en pantalla; `stagger` anima a sus hijos uno por uno. */
export function Rise({ children, className = "", stagger = false, delay = 0 }: {
  children: ReactNode; className?: string; stagger?: boolean; delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const targets = stagger ? Array.from(el.children) : el;
    gsap.from(targets, {
      y: 28, opacity: 0, duration: 0.9, ease: "power3.out", delay, stagger: stagger ? 0.07 : 0,
      scrollTrigger: { trigger: el, start: "top 92%", once: true },
    });
  }, { scope: ref });
  return <div ref={ref} className={className}>{children}</div>;
}
