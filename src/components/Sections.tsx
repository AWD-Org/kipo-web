"use client";

import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { gsap, prefersReducedMotion, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { Phone, Spot } from "./Phone";

/* ───────────────────────── Registrar en tres toques ───────────────────────── */

const TAPS = [
  { key: "monto", title: "Escribe el monto", body: "Con el teclado de Kipo, como una calculadora. Arriba eliges si es gasto o ingreso.",
    spot: { x: 50, y: 30.2, w: 78, h: 8 } },
  { key: "categoría", title: "Toca la categoría", body: "Un círculo por categoría; las que más usas salen primero. También eliges la tarjeta, la fecha o meses sin intereses.",
    spot: { x: 62.7, y: 64.4, w: 16.5, h: 9 } },
  { key: "listo", title: "Guarda con ✓", body: "Listo. Tu mes, tus tarjetas y tu Kipo se actualizan al momento.",
    spot: { x: 91.3, y: 10.45, w: 11.5, h: 5.3 } },
];

/** La pantalla se queda fija mientras bajas y un aro de vidrio señala cada paso en el iPhone. */
export function ThreeTaps() {
  const ref = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);

  useGSAP(() => {
    if (prefersReducedMotion() || !ref.current) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px)", () => {
      ScrollTrigger.create({
        trigger: ref.current, start: "top top", end: "+=180%", pin: true, scrub: true,
        onUpdate: (self) => setStep(Math.min(TAPS.length - 1, Math.floor(self.progress * TAPS.length))),
      });
    });
    return () => mm.revert();
  }, { scope: ref });

  const spot = TAPS[step].spot;
  return (
    <div ref={ref} className="relative flex min-h-svh items-center">
      <div aria-hidden className="mesh mesh-soft pointer-events-none absolute inset-0 opacity-70" />
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-4 py-24 sm:px-8 md:grid-cols-12">
        <div className="md:col-span-6">
          <h2 className="display text-[clamp(2.6rem,5vw,4.25rem)]">Cualquier movimiento, en tres toques.</h2>
          <p className="mt-4 max-w-md text-lg text-ink-2">Gastos, ingresos, lo que pagas a meses o lo que compartes con amigos. Sin formularios.</p>
          <ol className="mt-10 space-y-3">
            {TAPS.map((t, i) => (
              <li key={t.key}>
                <button type="button" onClick={() => setStep(i)}
                        className={`w-full rounded-[24px] p-5 text-left transition-all duration-500 ${i === step ? "glass shadow-[0_20px_40px_-26px_rgb(0_0_0/0.35)]" : "opacity-55 hover:opacity-80"}`}
                        aria-current={i === step ? "step" : undefined}>
                  <span className="flex items-center gap-3">
                    <span className={`grid size-8 place-items-center rounded-full text-sm font-semibold transition-colors duration-500 ${i === step ? "bg-brand text-on-brand" : "surface text-ink-2"}`}>{t.key === "listo" ? "✓" : i + 1}</span>
                    <span className="text-xl font-semibold">{t.title}</span>
                  </span>
                  <AnimatePresence initial={false}>
                    {i === step && (
                      <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
                                className="overflow-hidden pl-11 text-ink-2">
                        <span className="block pt-2">{t.body}</span>
                      </motion.p>
                    )}
                  </AnimatePresence>
                </button>
              </li>
            ))}
          </ol>
        </div>
        <div className="md:col-span-5 md:col-start-8">
          <div className="relative mx-auto w-[min(70vw,300px)]">
            <Phone light="/screens/add-light.jpg" dark="/screens/add-dark.jpg" rest={{ x: 4, y: 10 }}
                   overlay={<Spot {...spot} tap={step} />}
                   alt="Registrar un movimiento en Kipo: MXN 289.50 en la categoría comida, con el teclado de Kipo." />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────── Anillos de límites ───────────────────────── */

const RINGS = [
  { name: "comida", pct: 0.62, color: "#ff9500", icon: "M8 3v8m3-8v8M8 11a3 3 0 0 0 3 0m-1.5 0v10M16 3c-1.5 2-2 5 0 8v10" },
  { name: "súper", pct: 0.86, color: "#34c759", icon: "M3 4h2l2 11h11l2-8H6m3 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2Zm8 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" },
  { name: "salidas", pct: 0.34, color: "#af52de", icon: "M8 21h8M12 15v6M6 3h12l-6 9-6-9Z" },
  { name: "transporte", pct: 1.08, color: "#007aff", icon: "M5 16V9l2-4h10l2 4v7M5 16h14M5 16v3m14-3v3M8 12h.01M16 12h.01" },
];

/** Los anillos de Inicio: se llenan al aparecer; al 80 % el porcentaje se pone naranja con ⚠︎. */
export function Rings() {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useGSAP(() => {
    if (!ref.current) return;
    ScrollTrigger.create({ trigger: ref.current, start: "top 85%", once: true, onEnter: () => setOn(true) });
  }, { scope: ref });
  return (
    <div ref={ref} className="flex justify-between gap-3">
      {RINGS.map((r) => {
        const c = 2 * Math.PI * 26;
        const warn = r.pct >= 0.8 && r.pct < 1;
        const over = r.pct >= 1;
        return (
          <div key={r.name} className="flex flex-col items-center gap-2">
            <svg viewBox="0 0 64 64" className="size-16 sm:size-20" aria-hidden>
              <circle cx="32" cy="32" r="26" fill="none" stroke={r.color} strokeOpacity={0.16} strokeWidth="6" />
              <motion.circle cx="32" cy="32" r="26" fill="none" stroke={over ? "#ff3b30" : r.color} strokeWidth="6" strokeLinecap="round"
                             transform="rotate(-90 32 32)" strokeDasharray={c}
                             initial={{ strokeDashoffset: c }} animate={{ strokeDashoffset: on ? c * (1 - Math.min(r.pct, 1)) : c }}
                             transition={{ duration: 1.4, ease: [0.2, 0.8, 0.2, 1] }} />
              <path d={r.icon} transform="translate(20 20)" fill="none" stroke={r.color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className={`text-sm font-semibold ${warn ? "text-[#c9600a] [[data-theme=dark]_&]:text-[#ffb35c]" : over ? "text-[#d70015] [[data-theme=dark]_&]:text-[#ff6961]" : ""}`}>
              {warn && "⚠︎ "}{over && "ⓘ "}{Math.round(r.pct * 100)}%
            </span>
            <span className="text-sm text-ink-2">{r.name}</span>
          </div>
        );
      })}
    </div>
  );
}

/* ───────────────────────── Preguntas ───────────────────────── */

const FAQ = [
  { q: "¿Cuánto cuesta?", a: "Hoy Kipo es gratis." },
  { q: "¿Tengo que conectar mi banco?", a: "No. Kipo nunca pide acceso a tu banco, números de tarjeta ni contraseñas. Tú anotas tus gastos, o llegan solos si pagas con Apple Pay." },
  { q: "¿Alguien puede ver mis datos?", a: "No. Tus movimientos se cifran en tu iPhone antes de respaldarse y la llave es tuya: vive en tu Llavero de iCloud y en tu código de recuperación. Ni nosotros podemos leerlos. Sin anuncios y sin rastreo." },
  { q: "¿Funciona sin internet?", a: "Sí. Todo se guarda primero en tu iPhone, al instante. El respaldo se sube cuando vuelve la señal." },
  { q: "¿Qué pasa si cambio de iPhone?", a: "Entras con tu cuenta de Apple o Google y tus datos regresan. Si tu iPhone nuevo no tiene tu Llavero de iCloud, escribes tu código de recuperación." },
  { q: "¿Funciona con cualquier tarjeta?", a: "Sí. Kipo no se conecta a tu banco: registras cualquier tarjeta de crédito o débito con su nombre y sus fechas. El registro automático funciona con los pagos sin contacto de Apple Pay." },
  { q: "¿Y si pago en otra moneda?", a: "Kipo guarda el gasto en la moneda en la que pagaste y te lo muestra en la tuya al tipo de cambio del día." },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
      {FAQ.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q}>
            <h3>
              <button type="button" onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-6 rounded-xl py-6 text-left text-xl font-semibold">
                {f.q}
                <motion.span aria-hidden animate={{ rotate: isOpen ? 45 : 0 }}
                             className="grid size-9 shrink-0 place-items-center rounded-full surface text-2xl font-normal leading-none">+</motion.span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
                            className="overflow-hidden">
                  <p className="max-w-2xl pb-6 text-lg text-ink-2">{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
