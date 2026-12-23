"use client";

import Image from "next/image";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { type ReactNode, useEffect, useRef, useState } from "react";

/**
 * Avanza por una lista de momentos (en ms desde que empieza) y devuelve cuántos ya pasaron.
 * Arranca al entrar en pantalla y otra vez cada que cambia `run` (al pasar el cursor).
 * Con Reducir movimiento salta directo al final.
 */
function useTimeline(times: number[], go: boolean, run: number) {
  const reduce = useReducedMotion();
  const [done, setDone] = useState(0);
  useEffect(() => {
    if (!go || reduce) return;
    // Empieza de cero y marca cada momento al llegar.
    const ids = [setTimeout(() => setDone(0), 0), ...times.map((t, i) => setTimeout(() => setDone(i + 1), t))];
    return () => ids.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- `times` es fijo por bloque.
  }, [go, run, reduce]);
  return reduce && go ? times.length : done;
}

type Visual = (go: boolean, run: number) => ReactNode;

/** Un bloque del bento: la animación arriba, título y una línea abajo. Al pasar el cursor se repite. */
function Tile({ title, body, className = "", visual }: { title: string; body: string; className?: string; visual: Visual }) {
  const ref = useRef<HTMLElement>(null);
  const go = useInView(ref, { once: true, amount: 0.5 });
  const [run, setRun] = useState(0);
  return (
    <article ref={ref} onPointerEnter={(e) => { if (e.pointerType === "mouse") setRun((n) => n + 1); }}
             className={`surface group relative flex min-h-[188px] flex-col overflow-hidden rounded-[28px] p-5 md:p-4 transition-transform duration-300 hover:-translate-y-0.5 ${className}`}>
      <div aria-hidden className="relative flex min-h-0 flex-1 items-center justify-center">{visual(go, run)}</div>
      <div className="relative mt-3">
        <h3 className="text-lg font-semibold leading-tight">{title}</h3>
        <p className="mt-1 text-sm text-ink-2">{body}</p>
      </div>
    </article>
  );
}

const chip = "bg-[color-mix(in_srgb,var(--ink)_7%,transparent)]";
const ease = [0.2, 0.8, 0.2, 1] as const;

/* ── Registrar: el teclado escribe 289.50, se toca comida y se guarda. ── */
const TYPED = ["2", "8", "9", ".", "5", "0"];
const CATS = [
  { n: "súper", c: "#34c759", d: "M3 4h2l2 11h11l2-8H6m3 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2Zm8 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" },
  { n: "compras", c: "#ff2d55", d: "M6 8h12l-1 12H7L6 8Zm3 0a3 3 0 0 1 6 0" },
  { n: "comida", c: "#ff9500", d: "M8 3v8m3-8v8M8 11a3 3 0 0 0 3 0m-1.5 0v10M16 3c-1.5 2-2 5 0 8v10" },
  { n: "salidas", c: "#af52de", d: "M8 21h8M12 15v6M6 3h12l-6 9-6-9Z" },
];
const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", ".", "0", "⌫"];

function RegisterVisual(go: boolean, run: number) {
  return <Register go={go} run={run} />;
}
function Register({ go, run }: { go: boolean; run: number }) {
  const t = useTimeline([400, 650, 900, 1150, 1400, 1650, 2200, 2800, 3300], go, run);
  const typed = TYPED.slice(0, Math.min(t, TYPED.length)).join("");
  const [whole, cents] = typed.split(".");
  const picked = t >= 7, saved = t >= 8, listo = t >= 9;
  const pressed = t > 0 && t <= TYPED.length ? TYPED[t - 1] : null;
  return (
    <div className="flex w-full max-w-[420px] flex-col items-center">
      <div className="flex w-full items-center justify-between">
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${chip}`}>gasto ⇆</span>
        <motion.span className="grid size-9 place-items-center rounded-full text-sm"
                     animate={{ backgroundColor: saved ? "var(--ink)" : "color-mix(in srgb, var(--ink) 7%, transparent)", color: saved ? "var(--bg)" : "var(--ink-3)", scale: saved ? [1, 0.85, 1.08, 1] : 1 }}
                     transition={{ duration: 0.35 }}>✓</motion.span>
      </div>
      <div className="relative mt-1 h-14">
        <AnimatePresence mode="wait">
          {listo ? (
            <motion.p key="listo" className="display text-5xl" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}>Listo ✓</motion.p>
          ) : (
            <motion.p key="monto" className="display flex items-start text-5xl tabular-nums" exit={{ opacity: 0, y: -10 }}>
              <span className="mr-2 mt-2 text-xl text-ink-3">MXN</span>{whole || "0"}
              {cents !== undefined && <span className="mt-1 text-2xl text-ink-2">.{cents}</span>}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
      <div className="mt-3 flex gap-4">
        {CATS.map((c) => {
          const on = picked && c.n === "comida";
          return (
            <span key={c.n} className="flex flex-col items-center gap-1">
              <motion.span className="grid size-10 place-items-center rounded-full"
                           style={{ background: `color-mix(in srgb, ${c.c} 16%, transparent)` }}
                           animate={{ scale: on ? [1, 0.85, 1.1, 1] : 1, boxShadow: on ? `0 0 0 2px ${c.c}` : "0 0 0 0px transparent" }}
                           transition={{ duration: 0.35 }}>
                <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke={c.c} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d={c.d} /></svg>
              </motion.span>
              <span className={`text-[11px] ${on ? "font-semibold text-ink" : "text-ink-3"}`}>{c.n}</span>
            </span>
          );
        })}
      </div>
      <div className="mt-3 grid w-full grid-cols-3 gap-1">
        {KEYS.map((k) => (
          <motion.span key={k} className={`grid h-6 place-items-center rounded-[8px] text-sm font-medium ${chip}`}
                       animate={{ scale: pressed === k ? [1, 0.9, 1] : 1, backgroundColor: pressed === k ? "color-mix(in srgb, var(--ink) 18%, transparent)" : "color-mix(in srgb, var(--ink) 7%, transparent)" }}
                       transition={{ duration: 0.22 }}>{k}</motion.span>
        ))}
      </div>
    </div>
  );
}

/* ── Tarjetas ── */
function CardsVisual(go: boolean, run: number) {
  return (
    <div className="flex w-full items-center gap-4">
      <motion.div key={run} className="aspect-[1.6] w-[38%] shrink-0 rounded-[14px] bg-[linear-gradient(135deg,#7d8aa3,#4a5677_60%,#3d4866)] p-3 text-white shadow-[0_18px_30px_-18px_rgb(0_0_0/0.6)]"
                  initial={{ rotate: -8, y: 10, opacity: 0 }} animate={go ? { rotate: -4, y: 0, opacity: 1 } : {}} transition={{ type: "spring", stiffness: 160, damping: 16 }}>
        <p className="text-xs font-semibold">BBVA Azul</p>
        <p className="mt-6 text-[10px] opacity-70">crédito</p>
      </motion.div>
      <div className="min-w-0 flex-1">
        <p className="text-xs text-ink-2">pagas para no generar intereses</p>
        <p className="display mt-1 text-2xl tabular-nums sm:text-3xl">MXN 2,513.25</p>
        <p className="mt-1 text-xs text-ink-2">antes del 5 de enero</p>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[color-mix(in_srgb,var(--ink)_10%,transparent)]">
          <motion.div key={run} className="h-full w-[72%] origin-left rounded-full bg-[var(--ink)]" initial={{ scaleX: 0 }} animate={go ? { scaleX: 1 } : {}} transition={{ duration: 1.2, ease }} />
        </div>
        <p className="mt-2 text-[11px] text-ink-3">incluye MXN 1,083.25 de meses sin intereses</p>
      </div>
    </div>
  );
}

/* ── Límites ── */
const LIMITS = [{ n: "comida", p: 0.62, c: "#ff9500" }, { n: "súper", p: 0.86, c: "#34c759" }, { n: "transporte", p: 1.08, c: "#007aff" }];
function LimitsVisual(go: boolean, run: number) {
  const r = 20, len = 2 * Math.PI * r;
  return (
    <div className="flex gap-3">
      {LIMITS.map((x, i) => {
        const warn = x.p >= 0.8 && x.p < 1, over = x.p >= 1;
        return (
          <div key={x.n} className="flex flex-col items-center gap-1">
            <svg viewBox="0 0 50 50" className="size-14">
              <circle cx="25" cy="25" r={r} fill="none" stroke={x.c} strokeOpacity={0.16} strokeWidth="6" />
              <motion.circle key={run} cx="25" cy="25" r={r} fill="none" stroke={over ? "#ff3b30" : x.c} strokeWidth="6" strokeLinecap="round"
                             transform="rotate(-90 25 25)" strokeDasharray={len} initial={{ strokeDashoffset: len }}
                             animate={go ? { strokeDashoffset: len * (1 - Math.min(x.p, 1)) } : {}} transition={{ duration: 1.1, delay: 0.12 * i, ease }} />
            </svg>
            <span className={`text-xs font-semibold ${warn ? "text-[#c9600a] [[data-theme=dark]_&]:text-[#ffb35c]" : over ? "text-[#d70015] [[data-theme=dark]_&]:text-[#ff6961]" : ""}`}>
              {warn && "⚠︎ "}{over && "ⓘ "}{Math.round(x.p * 100)}%
            </span>
          </div>
        );
      })}
    </div>
  );
}

/* ── Amigos ── */
function FriendsVisual(go: boolean, run: number) {
  return (
    <motion.div key={run} className="w-full" initial={{ opacity: 0, y: 10 }} animate={go ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, ease }}>
      <div className="flex items-center gap-2">
        <span className="grid size-9 place-items-center rounded-full bg-[var(--mint)] text-sm font-semibold">A</span>
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-semibold">Ana te debe</span>
          <span className="block text-xs text-ink-2">cena del viernes</span>
        </span>
      </div>
      <p className="display mt-3 text-2xl tabular-nums">MXN 1,512</p>
      <motion.span className="mt-2 inline-block rounded-full bg-brand px-3 py-1 text-xs font-semibold text-on-brand"
                   initial={{ scale: 0.6, opacity: 0 }} animate={go ? { scale: 1, opacity: 1 } : {}} transition={{ delay: 0.5, type: "spring", stiffness: 260, damping: 14 }}>
        Cobrar
      </motion.span>
    </motion.div>
  );
}

/* ── Estadísticas ── */
const BARS = [{ v: 2140, c: "#ff9500" }, { v: 1860, c: "#34c759" }, { v: 1210, c: "#007aff" }, { v: 690, c: "#af52de" }, { v: 529, c: "#ff2d55" }];
function StatsVisual(go: boolean, run: number) {
  return (
    <div className="flex h-24 items-end gap-2.5">
      {BARS.map((b, i) => (
        <motion.span key={`${run}-${i}`} className="w-5 origin-bottom rounded-t-[6px] rounded-b-[3px]" style={{ background: b.c, height: `${(b.v / 2140) * 100}%` }}
                     initial={{ scaleY: 0.05 }} animate={go ? { scaleY: 1 } : {}} transition={{ duration: 0.8, delay: 0.08 * i, ease }} />
      ))}
    </div>
  );
}

/* ── Monedas ── */
function CurrencyVisual(go: boolean, run: number) {
  return (
    <div className="text-center">
      <motion.p key={`a${run}`} className="display text-3xl tabular-nums" initial={{ opacity: 0, y: 8 }} animate={go ? { opacity: 1, y: 0 } : {}}>EUR 12.50</motion.p>
      <motion.p key={`b${run}`} className="mt-1 text-sm text-ink-2" initial={{ opacity: 0, y: 8 }} animate={go ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.6 }}>
        ≈ MXN 246.25 en tu moneda
      </motion.p>
    </div>
  );
}

/* ── Avisos ── */
const NOTES = [{ t: "Paga tu BBVA Azul", b: "MXN 2,513.25 antes del 5 de ene." }, { t: "Comida va al 80 %", b: "Te quedan MXN 812.00." }];
function AlertsVisual(go: boolean, run: number) {
  return (
    <div className="w-full space-y-2">
      {NOTES.map((n, i) => (
        <motion.div key={`${run}-${i}`} className="glass flex items-start gap-2 rounded-[14px] p-2"
                    initial={{ opacity: 0, y: -14, scale: 0.96 }} animate={go ? { opacity: 1, y: 0, scale: 1 } : {}}
                    transition={{ delay: 0.2 + 0.35 * i, type: "spring", stiffness: 240, damping: 22 }}>
          <Image src="/app-icon.png" alt="" width={24} height={24} className="size-6 shrink-0 rounded-[6px]" />
          <span className="min-w-0">
            <span className="block truncate text-[11px] font-semibold">{n.t}</span>
            <span className="block truncate text-[11px] text-ink-2">{n.b}</span>
          </span>
        </motion.div>
      ))}
    </div>
  );
}

/* ── Privacidad: el movimiento se vuelve texto cifrado. ── */
const PLAIN = "Oxxo · MXN 89.00";
const CIPHER = "v1:9fK2xQ0aLmZ";
function PrivacyVisual(go: boolean, run: number) {
  return <Privacy go={go} run={run} />;
}
function Privacy({ go, run }: { go: boolean; run: number }) {
  const t = useTimeline([700, 800, 900, 1000, 1100, 1200], go, run);
  const pool = "abcdefXYZ0123456789kQmL";
  const text = t === 0 ? PLAIN : t >= 6 ? CIPHER
    : Array.from(CIPHER, (c, i) => (i < (t * CIPHER.length) / 6 ? c : pool[(i * 7 + t * 3) % pool.length])).join("");
  return (
    <div className="flex flex-col items-center gap-3">
      <motion.span className="grid size-12 place-items-center rounded-full glass" animate={{ scale: t >= 6 ? [1, 1.12, 1] : 1 }} transition={{ duration: 0.4 }}>
        <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
          <rect x="5" y="10.5" width="14" height="10" rx="2.5" /><path d={t >= 6 ? "M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3" : "M8.5 10.5V7.5a3.5 3.5 0 0 1 6.6-1.6"} />
        </svg>
      </motion.span>
      <span className={`rounded-full px-3 py-1 text-xs ${chip} ${t === 0 ? "font-semibold" : "font-mono text-ink-2"}`}>{text}</span>
    </div>
  );
}

/**
 * Todo lo que hace Kipo en una sola pantalla: un bento con una animación viva por función.
 * Registrar es el bloque grande; en celular va primero y el resto se apila.
 */
export function Features() {
  return (
    <div className="relative">
      <div aria-hidden className="mesh mesh-soft pointer-events-none absolute inset-0 opacity-60" />
      <div className="relative mx-auto flex min-h-svh w-full max-w-7xl flex-col justify-center px-3 py-20 sm:px-4 md:py-14">
        <div className="grid gap-4 md:grid-cols-12 md:items-end">
          <h2 className="display text-[clamp(2.6rem,4.2vw,3.75rem)] md:col-span-7">Todo tu dinero, en orden.</h2>
          <p className="text-lg text-ink-2 md:col-span-5">Gastos, tarjetas, límites y cuentas con amigos en un solo lugar, sin conectar tu banco ni dar contraseñas.</p>
        </div>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 md:grid-cols-4">
          <Tile className="sm:col-span-2 md:row-span-2" title="Registra en tres toques"
                body="Monto, categoría y listo. Sirve igual para gastos e ingresos, y si lo necesitas agregas tarjeta, nota o meses sin intereses."
                visual={RegisterVisual} />
          <Tile className="sm:col-span-2" title="Tarjetas sin intereses"
                body="Cuánto pagar y antes de qué día, contando lo que ya debes a meses." visual={CardsVisual} />
          <Tile title="Límites con aviso" body="Te avisa al llegar al 80 % y si te pasas." visual={LimitsVisual} />
          <Tile title="Cuentas claras" body="Divide un gasto y cobra con un mensaje." visual={FriendsVisual} />
          <Tile title="A dónde se va" body="Tu gasto por categoría. Usa las de Kipo o crea las tuyas." visual={StatsVisual} />
          <Tile title="Cualquier moneda" body="Pagas en euros o dólares y lo ves en la tuya, al tipo de cambio del día." visual={CurrencyVisual} />
          <Tile title="Avisos a tiempo" body="Antes de tu fecha de pago y al cerrar el mes." visual={AlertsVisual} />
          <Tile title="Solo tú lo ves" body="Se cifra antes de respaldarse, y puedes bloquear la app con Face ID." visual={PrivacyVisual} />
        </div>
      </div>
    </div>
  );
}
