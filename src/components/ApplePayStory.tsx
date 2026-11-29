"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { gsap, prefersReducedMotion, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { haptic } from "@/lib/haptics";
import { Kipo } from "./Kipo";
import { Phone } from "./Phone";

const CAPTIONS = [
  { title: "Pagas como siempre.", body: "Con tu iPhone o tu Apple Watch, en cualquier terminal sin contacto." },
  { title: "Kipo lo anota en segundos.", body: "Te llega “Anotado en Kipo” con el monto, el comercio y la moneda en que pagaste." },
  { title: "Tu mes ya está al día.", body: "El pago aparece en Inicio y tu gasto del mes se actualiza. Solo falta ponerle categoría." },
];

/**
 * La función principal contada con el scroll: el iPhone paga en la terminal, se acerca, cae el aviso
 * de Kipo y la pantalla cambia a Inicio con el movimiento ya registrado.
 */
export function ApplePayStory() {
  const ref = useRef<HTMLDivElement>(null);
  const amount = useRef<HTMLSpanElement>(null);
  const [phase, setPhase] = useState(0);

  useGSAP(() => {
    const root = ref.current;
    if (!root) return;
    const q = gsap.utils.selector(root);
    const total = { v: 6957.18 };
    const fmt = (v: number) => v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

    if (prefersReducedMotion()) {
      gsap.set(q(".ap-terminal"), { autoAlpha: 0 });
      gsap.set(q(".ap-pay"), { autoAlpha: 0 });
      gsap.set(q(".ap-home"), { autoAlpha: 1 });
      gsap.set(q(".ap-row"), { autoAlpha: 1, y: 0 });
      if (amount.current) amount.current.textContent = fmt(7046.18);
      setPhase(2);
      return;
    }

    const build = () => gsap.timeline({ defaults: { ease: "power2.inOut" }, paused: true })
      .set(q(".ap-home"), { autoAlpha: 0 })
      .set(q(".ap-notice"), { yPercent: -160, autoAlpha: 0 })
      .set(q(".ap-row"), { autoAlpha: 0, y: 16 })
      .set(q(".ap-check"), { scale: 0, autoAlpha: 0 })
      // 1. El iPhone se acerca a la terminal y paga.
      .fromTo(q(".ap-phone"), { x: "38%", y: "6%", rotate: 8, scale: 0.78 }, { x: "-6%", y: "-2%", rotate: -12, scale: 0.78, duration: 1 })
      .to(q(".ap-wave"), { scale: 1.6, autoAlpha: 0, duration: 0.5, stagger: 0.12 }, "-=0.35")
      .to(q(".ap-check"), { scale: 1, autoAlpha: 1, duration: 0.3, ease: "back.out(2)" }, "<0.1")
      .call(() => haptic("success"), undefined, "<")
      .to(q(".ap-terminal-screen"), { backgroundColor: "#34c759", duration: 0.2 }, "<")
      // 2. Zoom al iPhone y cae el aviso de Kipo.
      .to(q(".ap-terminal"), { autoAlpha: 0, x: "-20%", duration: 0.6 }, "+=0.2")
      .to(q(".ap-phone"), { x: "0%", y: "0%", rotate: 0, scale: 1, duration: 0.9 }, "<")
      .to(q(".ap-notice"), { yPercent: 0, autoAlpha: 1, duration: 0.5, ease: "back.out(1.4)" })
      .call(() => haptic("light"), undefined, "<0.2")
      .to({}, { duration: 0.5 })
      // 3. Inicio con el movimiento registrado.
      .to(q(".ap-notice"), { scale: 0.96, autoAlpha: 0, duration: 0.35 })
      .to(q(".ap-pay"), { autoAlpha: 0, duration: 0.4 }, "<")
      .to(q(".ap-home"), { autoAlpha: 1, duration: 0.4 }, "<")
      .to(total, { v: 7046.18, duration: 0.7, ease: "power1.out",
                   onUpdate: () => { if (amount.current) amount.current.textContent = fmt(total.v); } })
      .to(q(".ap-row"), { autoAlpha: 1, y: 0, duration: 0.4, ease: "back.out(1.6)" }, "<0.2")
      .to({}, { duration: 0.4 });
    const phaseOf = (p: number) => setPhase(p < 0.36 ? 0 : p < 0.66 ? 1 : 2);
    const mm = gsap.matchMedia();
    // Escritorio: la sección se queda fija y el scroll avanza la historia.
    mm.add("(min-width: 768px)", () => {
      const tl = build();
      ScrollTrigger.create({ trigger: root, start: "top top", end: "+=150%", pin: true, scrub: 0.35, anticipatePin: 1, animation: tl,
                            onUpdate: (self) => phaseOf(self.progress) });
    });
    // Celular: se reproduce sola al llegar.
    mm.add("(max-width: 767px)", () => {
      const tl = build().eventCallback("onUpdate", function (this: gsap.core.Timeline) { phaseOf(this.progress()); });
      ScrollTrigger.create({ trigger: root, start: "top 55%", once: true, onEnter: () => { tl.play(); } });
    });
    return () => mm.revert();
  }, { scope: ref });

  return (
    <div ref={ref} className="relative flex min-h-svh items-center overflow-hidden">
      <div aria-hidden className="mesh mesh-soft pointer-events-none absolute inset-0 opacity-70" />
      <div className="relative mx-auto flex w-full max-w-6xl flex-col items-center px-4 py-16 text-center sm:px-8">
        <h2 className="display text-[clamp(2.6rem,5vw,4.25rem)]">Pagas. Kipo lo anota.</h2>
        <p className="mt-3 max-w-xl text-lg text-ink-2">Conecta Apple Pay una vez y cada pago sin contacto se registra solo, en cualquier moneda.</p>

        {/* El escenario: la terminal a la izquierda y el iPhone al centro. */}
        <div className="relative mt-6 h-[440px] w-full max-w-3xl md:h-[470px]">
          <div className="absolute inset-y-0 right-[calc(50%+56px)] flex w-[34%] max-w-[170px] items-center sm:right-[calc(50%+80px)]">
            <div className="ap-terminal w-full">
              <div className="glass rounded-[24px] p-3.5 shadow-[0_30px_60px_-30px_rgb(0_0_0/0.45)]">
                <div className="ap-terminal-screen grid aspect-[4/3] place-items-center rounded-[14px] bg-[#1c1c1e] text-white">
                  <div className="text-center">
                    <p className="text-xs opacity-70">Oxxo</p>
                    <p className="display text-2xl">$89.00</p>
                  </div>
                </div>
                <div className="relative mx-auto mt-3 grid size-12 place-items-center">
                  {[0, 1, 2].map((i) => (
                    <span key={i} className="ap-wave absolute inset-0 rounded-full border-2 border-[var(--ink-3)]" />
                  ))}
                  <svg viewBox="0 0 24 24" className="size-6 text-ink" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" aria-hidden>
                    <path d="M8.5 8.5a5 5 0 0 1 0 7M12 6a8.5 8.5 0 0 1 0 12M15.5 3.5a12 12 0 0 1 0 17" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute inset-0 grid place-items-center">
            <div className="ap-phone w-[min(58vw,215px)]">
              <Phone tilt={false} rest={{ x: 0, y: 0 }} screen={<Screens amount={amount} />} />
            </div>
          </div>
        </div>

        {/* Los tres pasos en fila; se enciende el actual. */}
        <ol className="mt-6 grid w-full max-w-4xl gap-4 text-left md:grid-cols-3" aria-label="Cómo funciona">
          {CAPTIONS.map((c, i) => (
            <li key={c.title} className={`relative border-t-2 pt-4 transition-[opacity,border-color] duration-500 ${i === phase ? "border-[var(--ink)] opacity-100" : "border-[var(--hairline)] opacity-45"}`}>
              <p className="text-lg font-semibold">{c.title}</p>
              <p className="mt-1 text-ink-2">{c.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/** Las pantallas del iPhone en la secuencia: Apple Pay, el aviso de Kipo e Inicio. */
function Screens({ amount }: { amount: React.RefObject<HTMLSpanElement | null> }) {
  return (
    <div className="absolute inset-0 text-left text-[10px]" role="img"
         aria-label="Pago con Apple Pay, aviso Anotado en Kipo: MXN 89.00 en Oxxo, e Inicio con el movimiento registrado.">
      {/* Apple Pay. */}
      <div className="ap-pay absolute inset-0 flex flex-col items-center bg-black px-[8%] pt-[22%] text-white">
        <div className="aspect-[1.6] w-full rounded-[10px] bg-[linear-gradient(135deg,#7d8aa3,#4a5677_60%,#3d4866)] p-[6%] shadow-lg">
          <p className="text-[11px] font-semibold">BBVA Azul</p>
        </div>
        <div className="ap-check mt-[18%] grid size-14 place-items-center rounded-full border-2 border-[#34c759] text-[#34c759]">
          <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="m6 12 4 4 8-9" />
          </svg>
        </div>
        <p className="mt-3 text-[13px] font-semibold">Listo</p>
      </div>

      {/* Inicio de Kipo con el movimiento nuevo. */}
      <div className="ap-home absolute inset-0 bg-[var(--bg)] text-ink">
        <div aria-hidden className="mesh absolute inset-x-0 top-0 h-[60%]" />
        <div className="relative flex flex-col items-center px-[5%] pt-[18%]">
          <Kipo stage="sprout" mood="happy" className="w-[38%]" title="Kipo" />
          <p className="mt-2 text-[10px] text-ink-2">gastado en noviembre</p>
          <p className="display mt-1 text-[26px] leading-none">
            <span className="text-[13px] text-ink-3">MXN </span><span ref={amount}>6,957.18</span>
          </p>
          <div className="mt-[14%] w-full">
            <div className="flex justify-between text-[10px] text-ink-2"><span>hoy</span><span>−MXN 89.00</span></div>
            <div className="ap-row glass mt-2 flex items-center gap-1.5 rounded-[14px] p-2">
              <span className="grid size-6 shrink-0 place-items-center rounded-[8px] bg-[color-mix(in_srgb,var(--ink)_8%,transparent)] text-[13px]">?</span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[11px] font-semibold">Oxxo</span>
                <span className="block truncate text-[9px] text-ink-2">por clasificar</span>
              </span>
              <span className="shrink-0 whitespace-nowrap text-[10px] font-semibold">−MXN 89.00</span>
            </div>
            <div className="mt-4 flex justify-between text-[10px] text-ink-2"><span>ayer</span><span>+MXN 17,871.00</span></div>
            {[["Nómina", "ingreso", "+MXN 18,000.00", "text-[var(--positive)]"], ["Spotify", "suscripciones", "−MXN 129.00", ""]].map(([n, c, v, cls]) => (
              <div key={n} className="mt-2 flex items-center gap-1.5 px-2">
                <span className="grid size-6 shrink-0 place-items-center rounded-[8px] bg-[color-mix(in_srgb,var(--ink)_8%,transparent)] text-[11px]">{n[0]}</span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[11px] font-semibold">{n}</span>
                  <span className="block truncate text-[9px] text-ink-2">{c}</span>
                </span>
                <span className={`shrink-0 whitespace-nowrap text-[10px] font-semibold ${cls}`}>{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* El aviso. */}
      <div className="ap-notice absolute inset-x-[4%] top-[7%] z-10 flex items-start gap-2 rounded-[16px] bg-[color-mix(in_srgb,var(--bg)_82%,transparent)] p-2.5 text-ink shadow-[0_12px_30px_-12px_rgb(0_0_0/0.5)] backdrop-blur-xl">
        <Image src="/app-icon.png" alt="" aria-hidden width={28} height={28} className="size-7 shrink-0 rounded-[7px]" />
        <span className="min-w-0">
          <span className="flex justify-between gap-2 text-[10px]"><b className="font-semibold">Anotado en Kipo</b><span className="text-ink-3">ahora</span></span>
          <span className="block text-[10px] leading-snug text-ink-2">MXN 89.00 en Oxxo. Tócalo para clasificarlo.</span>
        </span>
      </div>
    </div>
  );
}
