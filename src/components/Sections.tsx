"use client";

import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { gsap, prefersReducedMotion, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { Phone } from "./Phone";

/* ───────────────────────── Registrar en tres toques ───────────────────────── */

const TAPS = [
  { key: "monto", title: "Escribe el monto", body: "Con el teclado de Kipo, como una calculadora. Desliza a un lado para borrar.", spot: { x: 51, y: 30, w: 74, h: 9 } },
  { key: "categoría", title: "Toca la categoría", body: "Un círculo por categoría. Las que más usas salen primero.", spot: { x: 62.7, y: 64.5, w: 15, h: 9.5 } },
  { key: "listo", title: "Guarda con ✓", body: "Listo. Tu gasto del mes y tu Kipo se actualizan al momento.", spot: { x: 91.3, y: 10.5, w: 12, h: 5.6 } },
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
          <h2 className="display text-[clamp(2.6rem,5vw,4.25rem)]">Un gasto, tres toques.</h2>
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
                   alt="Registrar un gasto en Kipo: MXN 289.50 en la categoría comida, con el teclado de Kipo.">
              {/* Aro que señala el paso actual sobre la captura. */}
              <motion.span aria-hidden className="pointer-events-none absolute rounded-full border-2 border-[var(--ink)] shadow-[0_0_0_6px_color-mix(in_srgb,var(--lilac)_60%,transparent)]"
                           style={{ translateZ: 12 }}
                           animate={{ left: `${3.2 + spot.x * 0.936 - (spot.w * 0.936) / 2}%`, top: `${1.6 + spot.y * 0.97 - (spot.h * 0.97) / 2}%`,
                                      width: `${spot.w * 0.936}%`, height: `${spot.h * 0.97}%` }}
                           transition={{ type: "spring", stiffness: 160, damping: 20 }} />
            </Phone>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────── Galería de pantallas ───────────────────────── */

const SCREENS = [
  { light: "/screens/home-light.jpg", dark: "/screens/home-dark.jpg", label: "Inicio", alt: "Inicio: lo gastado en el mes, lo que queda al día, lo que hay por pagar y Kipo." },
  { light: "/screens/add-light.jpg", dark: "/screens/add-dark.jpg", label: "Registrar", alt: "Registrar un gasto con el teclado de Kipo y las categorías." },
  { light: "/screens/cards-light.jpg", dark: "/screens/cards-dark.jpg", label: "Tarjetas", alt: "Tarjetas: cuánto pagar para no generar intereses, fecha de corte y meses sin intereses." },
  { light: "/screens/friends-light.jpg", label: "Amigos", alt: "Amigos: cuánto te deben y cuánto debes, por persona." },
  { light: "/screens/welcome-light.jpg", label: "Bienvenida", alt: "Bienvenida de Kipo: Cuida tu dinero. Crece tu Kipo." },
];

/** Las pantallas de la app de lado, en 3D. En escritorio se recorren con el scroll; en el celular, deslizando. */
export function Gallery() {
  const ref = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (prefersReducedMotion() || !ref.current || !track.current) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px)", () => {
      const distance = () => track.current!.scrollWidth - window.innerWidth + 64;
      gsap.to(track.current, {
        x: () => -distance(), ease: "none",
        scrollTrigger: { trigger: ref.current, start: "top top", end: () => `+=${distance()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true },
      });
    });
    return () => mm.revert();
  }, { scope: ref });

  return (
    <div ref={ref} className="relative overflow-hidden md:flex md:h-svh md:flex-col md:justify-center md:pt-12">
      <div className="mx-auto w-full max-w-6xl px-4 pt-24 sm:px-8 md:pt-0">
        <h2 className="display text-[clamp(2.6rem,5vw,4.25rem)]">Así se ve Kipo.</h2>
        <p className="mt-4 max-w-md text-lg text-ink-2">Capturas reales de la app, con datos de ejemplo.</p>
      </div>
      <div ref={track}
           className="mt-10 flex snap-x snap-mandatory gap-10 overflow-x-auto px-4 pb-16 sm:px-8 md:w-max md:overflow-visible md:pb-0 md:pl-[max(2rem,calc((100vw-72rem)/2+2rem))]">
        {SCREENS.map((s, i) => (
          <figure key={s.label} className="w-[62vw] shrink-0 snap-center sm:w-[230px] lg:w-[min(230px,24svh)]">
            <Phone light={s.light} dark={s.dark} alt={s.alt} rest={{ x: 4, y: i % 2 ? 12 : -12 }} />
            <figcaption className="mt-6 text-center text-sm text-ink-2">{s.label}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

/* ───────────────────────── El texto que se cifra ───────────────────────── */

const PLAIN = "MXN 289.50 en Tacos El Güero · BBVA Azul";
const CIPHER = "v1:Kx9fQ2mZ7pLwR4tYb8NcV1hJ6sDe3GaUo0iTq";
const POOL = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz0123456789+/";

/** Al bajar, un gasto en claro se vuelve el texto ilegible que de verdad llega a la nube. */
export function Cipher() {
  const ref = useRef<HTMLDivElement>(null);
  const [text, setText] = useState(PLAIN);
  const [locked, setLocked] = useState(false);

  useGSAP(() => {
    if (!ref.current) return;
    if (prefersReducedMotion()) { setText(CIPHER); setLocked(true); return; }
    ScrollTrigger.create({
      trigger: ref.current, start: "top 75%", end: "top 25%", scrub: true,
      onUpdate: (self) => {
        const p = self.progress;
        const n = Math.max(PLAIN.length, CIPHER.length);
        let out = "";
        for (let i = 0; i < n; i++) {
          const t = i / n;
          if (t < p - 0.12) out += CIPHER[i] ?? "";
          else if (t < p) out += POOL[Math.floor(Math.random() * POOL.length)];
          else out += PLAIN[i] ?? "";
        }
        setText(out);
        setLocked(p > 0.95);
      },
    });
  }, { scope: ref });

  return (
    <div ref={ref} className="glass rounded-[28px] p-6 sm:p-8">
      <div className="flex items-center justify-between text-sm text-ink-2">
        <span>{locked ? "lo que llega a la nube" : "lo que ves en tu iPhone"}</span>
        <motion.svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" aria-hidden
                    animate={{ rotate: locked ? 0 : -12 }}>
          <rect x="5" y="11" width="14" height="10" rx="2.5" />
          <path d={locked ? "M8 11V8a4 4 0 0 1 8 0v3" : "M8 11V8a4 4 0 0 1 7.5-2"} />
        </motion.svg>
      </div>
      <p className="mt-4 break-all font-mono text-[15px] leading-relaxed sm:text-lg" aria-label="Un gasto se cifra en tu iPhone antes de respaldarse">
        {text}
      </p>
    </div>
  );
}

/* ───────────────────────── Anillos de límites ───────────────────────── */

const RINGS = [
  { name: "comida", pct: 0.62, color: "#ff9500", icon: "M8 3v8m3-8v8M8 11a3 3 0 0 0 3 0m-1.5 0v10M16 3c-1.5 2-2 5 0 8v10" },
  { name: "súper", pct: 0.86, color: "#34c759", icon: "M3 4h2l2 11h11l2-8H6m3 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2Zm8 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" },
  { name: "salidas", pct: 0.34, color: "#af52de", icon: "M8 21h8M12 15v6M6 3h12l-6 9-6-9Z" },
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
        const warn = r.pct >= 0.8;
        return (
          <div key={r.name} className="flex flex-col items-center gap-2">
            <svg viewBox="0 0 64 64" className="size-20" aria-hidden>
              <circle cx="32" cy="32" r="26" fill="none" stroke={r.color} strokeOpacity={0.16} strokeWidth="6" />
              <motion.circle cx="32" cy="32" r="26" fill="none" stroke={r.color} strokeWidth="6" strokeLinecap="round"
                             transform="rotate(-90 32 32)" strokeDasharray={c}
                             initial={{ strokeDashoffset: c }} animate={{ strokeDashoffset: on ? c * (1 - r.pct) : c }}
                             transition={{ duration: 1.4, ease: [0.2, 0.8, 0.2, 1] }} />
              <path d={r.icon} transform="translate(20 20)" fill="none" stroke={r.color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className={`text-sm font-semibold ${warn ? "text-[#c9600a] [[data-theme=dark]_&]:text-[#ffb35c]" : ""}`}>
              {warn && "⚠︎ "}{Math.round(r.pct * 100)}%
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
