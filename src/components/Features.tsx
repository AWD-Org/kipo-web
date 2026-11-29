"use client";

import Image from "next/image";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { haptic } from "@/lib/haptics";
import { Phone } from "./Phone";

type Feature = { key: string; name: string; title: string; body: string; screen: ReactNode; label: string };

/** Una captura real de la app, clara y oscura. */
function Shot({ light, dark }: { light: string; dark?: string }) {
  return (
    <>
      <Image src={light} alt="" fill sizes="(max-width: 768px) 70vw, 320px"
             className={dark ? "object-cover [[data-theme=dark]_&]:opacity-0" : "object-cover"} />
      {dark && <Image src={dark} alt="" fill sizes="(max-width: 768px) 70vw, 320px" className="object-cover opacity-0 [[data-theme=dark]_&]:opacity-100" />}
    </>
  );
}

/** Pantalla dibujada con los tokens de Kipo, para lo que no tiene captura. */
function Drawn({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="absolute inset-0 bg-[var(--bg)] text-ink">
      <div aria-hidden className="mesh absolute inset-x-0 top-0 h-[55%] opacity-80" />
      <div className="relative flex h-full flex-col px-[7%] pt-[20%]">
        <p className="display text-[22px] leading-none">{title}</p>
        <div className="mt-[10%] flex-1">{children}</div>
      </div>
    </div>
  );
}

const money = "font-semibold tabular-nums";

function LimitsScreen() {
  const rings = [
    { n: "comida", p: 0.62, c: "#ff9500" }, { n: "súper", p: 0.86, c: "#34c759" },
    { n: "salidas", p: 0.34, c: "#af52de" }, { n: "transporte", p: 1.08, c: "#007aff" },
  ];
  const r = 22, len = 2 * Math.PI * r;
  return (
    <Drawn title="Límites">
      <div className="glass rounded-[18px] p-3">
        <div className="flex justify-between text-[10px] text-ink-2"><span>noviembre</span><span>MXN 6,957 de 9,000</span></div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-[color-mix(in_srgb,var(--ink)_10%,transparent)]">
          <motion.div className="h-full rounded-full bg-[var(--ink)]" initial={{ width: 0 }} animate={{ width: "77%" }} transition={{ duration: 1, ease: [0.2, 0.8, 0.2, 1] }} />
        </div>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3">
        {rings.map((x, i) => {
          const warn = x.p >= 0.8 && x.p < 1, over = x.p >= 1;
          return (
            <div key={x.n} className="glass flex flex-col items-center rounded-[18px] py-3">
              <svg viewBox="0 0 56 56" className="size-14" aria-hidden>
                <circle cx="28" cy="28" r={r} fill="none" stroke={x.c} strokeOpacity={0.16} strokeWidth="6" />
                <motion.circle cx="28" cy="28" r={r} fill="none" stroke={over ? "#ff3b30" : x.c} strokeWidth="6" strokeLinecap="round"
                               transform="rotate(-90 28 28)" strokeDasharray={len} initial={{ strokeDashoffset: len }}
                               animate={{ strokeDashoffset: len * (1 - Math.min(x.p, 1)) }} transition={{ duration: 1.1, delay: 0.1 * i, ease: [0.2, 0.8, 0.2, 1] }} />
              </svg>
              <span className={`mt-1 text-[11px] font-semibold ${warn ? "text-[#c9600a] [[data-theme=dark]_&]:text-[#ffb35c]" : over ? "text-[#d70015] [[data-theme=dark]_&]:text-[#ff6961]" : ""}`}>
                {warn && "⚠︎ "}{over && "ⓘ "}{Math.round(x.p * 100)}%
              </span>
              <span className="text-[10px] text-ink-2">{x.n}</span>
            </div>
          );
        })}
      </div>
    </Drawn>
  );
}

function StatsScreen() {
  const rows = [
    { n: "comida", v: 2140, c: "#ff9500" }, { n: "súper", v: 1860, c: "#34c759" },
    { n: "transporte", v: 1210, c: "#007aff" }, { n: "salidas", v: 690, c: "#af52de" }, { n: "suscripciones", v: 529, c: "#ff2d55" },
  ];
  return (
    <Drawn title="Estadísticas">
      <div className="glass rounded-[18px] p-3">
        <p className="text-[10px] text-ink-2">ingresos y gastos de noviembre</p>
        {[["ingresos", 18000, "var(--positive)"], ["gastos", 6957, "var(--ink)"]].map(([n, v, c]) => (
          <div key={n as string} className="mt-2">
            <div className="flex justify-between text-[10px]"><span>{n}</span><span className={money}>MXN {(v as number).toLocaleString("en-US")}</span></div>
            <motion.div className="mt-1 h-2 rounded-full" style={{ background: c as string }}
                        initial={{ width: 0 }} animate={{ width: `${((v as number) / 18000) * 100}%` }} transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }} />
          </div>
        ))}
      </div>
      <div className="glass mt-3 space-y-2.5 rounded-[18px] p-3">
        <p className="text-[10px] text-ink-2">por categoría</p>
        {rows.map((x, i) => (
          <div key={x.n}>
            <div className="flex justify-between text-[10px]"><span>{x.n}</span><span className={money}>MXN {x.v.toLocaleString("en-US")}</span></div>
            <motion.div className="mt-1 h-1.5 rounded-full" style={{ background: x.c }}
                        initial={{ width: 0 }} animate={{ width: `${(x.v / 2140) * 100}%` }} transition={{ duration: 0.8, delay: 0.08 * i, ease: [0.2, 0.8, 0.2, 1] }} />
          </div>
        ))}
      </div>
    </Drawn>
  );
}

function CurrencyScreen() {
  const rows = [
    { n: "Café de Flore", c: "salidas · París", o: "EUR 12.50", m: "MXN 246.25" },
    { n: "Uber", c: "transporte · Nueva York", o: "USD 18.40", m: "MXN 331.20" },
    { n: "Oxxo", c: "comida", o: "MXN 89.00", m: "" },
  ];
  return (
    <Drawn title="Movimientos">
      <p className="text-[10px] text-ink-2">esta semana · tu moneda es MXN</p>
      <div className="mt-3 space-y-2">
        {rows.map((x, i) => (
          <motion.div key={x.n} className="glass flex items-center gap-2 rounded-[14px] p-2.5"
                      initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 * i }}>
            <span className="grid size-7 shrink-0 place-items-center rounded-[9px] bg-[color-mix(in_srgb,var(--ink)_8%,transparent)] text-[11px]">{x.n[0]}</span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[11px] font-semibold">{x.n}</span>
              <span className="block truncate text-[9px] text-ink-2">{x.c}</span>
            </span>
            <span className="text-right">
              <span className={`block text-[11px] ${money}`}>−{x.o}</span>
              {x.m && <span className="block text-[9px] text-ink-2">≈ {x.m}</span>}
            </span>
          </motion.div>
        ))}
      </div>
      <p className="mt-4 text-[10px] leading-snug text-ink-2">El monto original nunca cambia. Si tu banco cobró otra cosa, la corriges y esa manda.</p>
    </Drawn>
  );
}

function AlertsScreen() {
  const notes = [
    { t: "Paga tu BBVA Azul", b: "MXN 2,513.25 antes del 5 de diciembre para no generar intereses.", w: "9:00" },
    { t: "Comida va al 80 %", b: "Te quedan MXN 812.00 de tu límite del mes.", w: "ayer" },
    { t: "Así cerró octubre", b: "Gastaste MXN 7,412.60, dentro de tu límite. Tu Kipo creció.", w: "1 nov" },
  ];
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#1c1c1e] text-white">
      <div aria-hidden className="mesh absolute inset-0 opacity-60" />
      <div className="relative flex flex-col items-center pt-[16%]">
        <p className="text-[12px] font-semibold opacity-80">lunes 1 de diciembre</p>
        <p className="display text-[54px] leading-none">9:41</p>
      </div>
      <div className="relative mt-[14%] space-y-2 px-[4%]">
        {notes.map((n, i) => (
          <motion.div key={n.t} className="flex items-start gap-2 rounded-[16px] bg-white/80 p-2.5 text-[#1c1c1e] backdrop-blur-xl"
                      initial={{ opacity: 0, y: -14, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ delay: 0.15 + 0.18 * i, type: "spring", stiffness: 220, damping: 22 }}>
            <Image src="/app-icon.png" alt="" width={28} height={28} className="size-7 shrink-0 rounded-[7px]" />
            <span className="min-w-0">
              <span className="flex justify-between gap-2 text-[10px]"><b className="font-semibold">{n.t}</b><span className="opacity-50">{n.w}</span></span>
              <span className="block text-[10px] leading-snug opacity-75">{n.b}</span>
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function PrivacyScreen() {
  return (
    <Drawn title="Tu respaldo">
      <div className="flex flex-col items-center">
        <motion.div className="glass grid size-24 place-items-center rounded-full"
                    initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 180, damping: 14 }}>
          <svg viewBox="0 0 24 24" className="size-10" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <rect x="5" y="10.5" width="14" height="10" rx="2.5" /><path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3" />
          </svg>
        </motion.div>
        <p className="mt-3 text-[12px] font-semibold">cifrado en tu iPhone</p>
      </div>
      <div className="glass mt-5 rounded-[16px] p-3 text-[10px]">
        <div className="flex justify-between"><span className="text-ink-2">en tu iPhone</span><span className="font-semibold">Oxxo · MXN 89.00</span></div>
        <div className="mt-2 flex justify-between gap-3"><span className="shrink-0 text-ink-2">en la nube</span><span className="truncate font-mono text-ink-3">v1:9fK2xQ0aLm…</span></div>
      </div>
      <div className="mt-3 space-y-1.5 text-[10px] text-ink-2">
        <p>✓ La llave vive en tu Llavero de iCloud</p>
        <p>✓ Y en tu código de recuperación</p>
        <p>✓ Funciona sin internet</p>
      </div>
    </Drawn>
  );
}

const FEATURES: Feature[] = [
  { key: "registro", name: "Registrar", title: "Gastos e ingresos, en tres toques.",
    body: "Monto, categoría y listo. Si hace falta, tarjeta, fecha, nota, suscripción o meses sin intereses. Y tus propias categorías.",
    screen: <Shot light="/screens/add-light.jpg" dark="/screens/add-dark.jpg" />, label: "Registrar un movimiento: MXN 289.50 en comida." },
  { key: "inicio", name: "Tu mes", title: "Tu mes, de un vistazo.",
    body: "Cuánto llevas gastado, cuánto te queda al día, qué tienes por pagar y con qué tarjeta conviene comprar hoy.",
    screen: <Shot light="/screens/home-light.jpg" dark="/screens/home-dark.jpg" />, label: "Inicio: gastado en noviembre MXN 6,957.18 y lo que queda al día." },
  { key: "tarjetas", name: "Tarjetas", title: "Tus tarjetas, sin intereses.",
    body: "Corte y fecha límite de cada tarjeta, cuánto pagar para no generar intereses y lo que ya está comprometido en meses sin intereses.",
    screen: <Shot light="/screens/cards-light.jpg" dark="/screens/cards-dark.jpg" />, label: "Tarjetas: BBVA Azul, pagas MXN 2,513.25 antes del 5 de diciembre." },
  { key: "limites", name: "Límites", title: "Límites que avisan.",
    body: "Uno para el mes y uno por categoría. Al 80 % el anillo se pone naranja; si te pasas, rojo. Y si quieres, una notificación.",
    screen: <LimitsScreen />, label: "Límites: comida 62 %, súper 86 %, salidas 34 %, transporte 108 %." },
  { key: "amigos", name: "Amigos", title: "Cuentas claras con amigos.",
    body: "Divide un gasto al registrarlo o después y ve quién te debe. Cobrar comparte un mensaje; saldar cierra la deuda.",
    screen: <Shot light="/screens/friends-light.jpg" />, label: "Amigos: te deben MXN 1,574; Ana te debe MXN 1,512." },
  { key: "estadisticas", name: "Estadísticas", title: "En qué se va tu dinero.",
    body: "Gasto por categoría, ingresos contra gastos, tendencias y cuánto pagas al mes en suscripciones.",
    screen: <StatsScreen />, label: "Estadísticas: ingresos MXN 18,000, gastos MXN 6,957, por categoría." },
  { key: "moneda", name: "Monedas", title: "Paga en cualquier moneda.",
    body: "Cada movimiento guarda su monto y moneda originales, y lo ves en la tuya con el tipo de cambio de ese día.",
    screen: <CurrencyScreen />, label: "Movimientos en EUR y USD con su equivalente en MXN." },
  { key: "avisos", name: "Avisos", title: "Avisos a tiempo.",
    body: "Antes de la fecha límite de tu tarjeta, al acercarte a un límite y el día 1 con el cierre de tu mes.",
    screen: <AlertsScreen />, label: "Pantalla bloqueada con avisos de Kipo: pago de tarjeta, límite al 80 % y cierre de mes." },
  { key: "privacidad", name: "Privacidad", title: "Solo tú ves tus datos.",
    body: "Todo se guarda primero en tu iPhone y funciona sin internet. El respaldo se cifra antes de subir, con una llave que solo tú tienes.",
    screen: <PrivacyScreen />, label: "Respaldo cifrado: en la nube solo se ve texto cifrado." },
];

const AUTO_MS = 5200;

/**
 * Todo lo que hace Kipo: eliges una función y el iPhone cambia a esa pantalla. Mientras nadie toca,
 * avanza solo con una barra de progreso.
 */
export function Features() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  const playing = auto && inView && !reduce;

  useEffect(() => {
    if (!playing) return;
    const id = setTimeout(() => setI((n) => (n + 1) % FEATURES.length), AUTO_MS);
    return () => clearTimeout(id);
  }, [playing, i]);

  function pick(n: number) {
    haptic("selection");
    setAuto(false);
    setI(n);
  }

  const f = FEATURES[i];
  return (
    <div ref={ref} className="relative">
      <div aria-hidden className="mesh mesh-soft pointer-events-none absolute inset-0 opacity-70" />
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-4 py-24 sm:px-8 md:grid-cols-12 md:py-36">
        <div className="min-w-0 md:col-span-6">
          <h2 className="display text-[clamp(2.6rem,5vw,4.25rem)]">Todo tu dinero, en una app.</h2>
          <p className="mt-4 max-w-md text-lg text-ink-2">Lo que usas cada día y lo que te salva a fin de mes.</p>

          {/* Las funciones: chips que se deslizan en celular, lista en escritorio. */}
          <div role="tablist" aria-label="Funciones de Kipo"
               className="-mx-4 mt-10 flex gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0">
            {FEATURES.map((x, n) => {
              const on = n === i;
              return (
                <button key={x.key} type="button" role="tab" aria-selected={on} aria-controls="kipo-feature" onClick={() => pick(n)}
                        className={`relative shrink-0 overflow-hidden rounded-full px-4 py-2.5 text-left text-[15px] font-semibold transition-colors duration-300 ${on ? "bg-brand text-on-brand" : "surface text-ink-2 hover:text-ink"}`}>
                  {on && playing && (
                    <motion.span key={`bar-${i}`} aria-hidden className="absolute inset-y-0 left-0 bg-white/15 [[data-theme=dark]_&]:bg-black/10"
                                 initial={{ width: "0%" }} animate={{ width: "100%" }} transition={{ duration: AUTO_MS / 1000, ease: "linear" }} />
                  )}
                  <span className="relative">{x.name}</span>
                </button>
              );
            })}
          </div>

          <div id="kipo-feature" role="tabpanel" aria-live="polite" className="mt-8 min-h-[9.5rem]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={f.key} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.3, ease: [0.2, 0.8, 0.2, 1] }}>
                <p className="text-2xl font-semibold">{f.title}</p>
                <p className="mt-2 max-w-md text-lg text-ink-2">{f.body}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="md:col-span-5 md:col-start-8">
          <div className="relative mx-auto w-[min(70vw,300px)]">
            <Phone rest={{ x: 4, y: -10 }} screen={
              <div className="absolute inset-0" role="img" aria-label={f.label}>
                <AnimatePresence initial={false}>
                  <motion.div key={f.key} className="absolute inset-0"
                              initial={{ opacity: 0, scale: 1.04, filter: "blur(6px)" }} animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                              exit={{ opacity: 0, scale: 0.98 }} transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}>
                    {f.screen}
                  </motion.div>
                </AnimatePresence>
              </div>
            } />
          </div>
        </div>
      </div>
    </div>
  );
}
