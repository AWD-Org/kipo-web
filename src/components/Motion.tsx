"use client";

import Lenis from "lenis";
import { useEffect, useRef, type ReactNode, type RefObject } from "react";
import { gsap, prefersReducedMotion, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";

/** Scroll suave (Lenis) sincronizado con ScrollTrigger. Sin él con Reducir movimiento. */
export function SmoothScroll() {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const lenis = new Lenis({ lerp: 0.11, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(tick); lenis.destroy(); };
  }, []);
  return null;
}

/**
 * Título que se arma palabra por palabra al entrar en pantalla (SplitText con máscara).
 * El servidor pinta el texto completo; con Reducir movimiento se queda así.
 */
export function SplitReveal({ as = "h2", className = "", children }: {
  as?: "h1" | "h2" | "h3" | "p"; className?: string; children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) { el.style.visibility = "visible"; return; }
    const split = SplitText.create(el, { type: "words", mask: "words", wordsClass: "split-word" });
    el.style.visibility = "visible";
    gsap.from(split.words, {
      yPercent: 110, opacity: 0, duration: 0.9, ease: "expo.out", stagger: 0.06,
      scrollTrigger: { trigger: el, start: "top 85%", once: true },
    });
    return () => split.revert();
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
      y: 48, opacity: 0, duration: 1, ease: "expo.out", delay, stagger: stagger ? 0.12 : 0,
      scrollTrigger: { trigger: el, start: "top 85%", once: true },
    });
  }, { scope: ref });
  return <div ref={ref} className={className}>{children}</div>;
}

/** Desplazamiento con el scroll (parallax): `speed` positivo baja más lento que la página. */
export function Parallax({ children, className = "", speed = 0.15, rotate = 0 }: {
  children: ReactNode; className?: string; speed?: number; rotate?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    gsap.fromTo(el, { yPercent: speed * 60, rotate: -rotate }, {
      yPercent: -speed * 60, rotate, ease: "none",
      scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
    });
  }, { scope: ref });
  return <div ref={ref} className={className}>{children}</div>;
}
