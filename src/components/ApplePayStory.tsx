"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { gsap, prefersReducedMotion, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { haptic } from "@/lib/haptics";
import { Kipo } from "./Kipo";
import { Phone } from "./Phone";

const STEPS = [
  { title: "Pagas como siempre", body: "Acercas tu iPhone o tu Apple Watch a la terminal. Nada cambia en tu forma de pagar." },
  { title: "Kipo te avisa", body: "Unos segundos después te llega la notificación con el monto, el comercio y la moneda." },
  { title: "Queda en tu mes", body: "Al abrirla, el pago ya está en Inicio y tu gasto del mes se ajusta. Solo eliges la categoría." },
];

const fmt = (v: number) => v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/**
 * La función principal, contada con el scroll como pasa en la vida real:
 * Face ID en Wallet → el iPhone se acerca a la terminal y paga → pantalla bloqueada con el aviso
 * de Kipo → al tocarlo se abre Inicio con el movimiento ya registrado.
 */
export function ApplePayStory() {
  const ref = useRef<HTMLDivElement>(null);
  const amount = useRef<HTMLSpanElement>(null);
  const [phase, setPhase] = useState(0);

  useGSAP(() => {
    const root = ref.current;
    if (!root) return;
    const q = gsap.utils.selector(root);

    if (prefersReducedMotion()) {
      gsap.set(q(".ap-terminal, .ap-wallet, .ap-lock, .ap-tap"), { autoAlpha: 0 });
      gsap.set(q(".ap-home"), { autoAlpha: 1 });
      if (amount.current) amount.current.textContent = fmt(6184.09);
      setPhase(2);
      return;
    }

    const build = () => {
      const total = { v: 6095.09 };
      const tl = gsap.timeline({ defaults: { ease: "power2.inOut" }, paused: true })
        .set(q(".ap-lock, .ap-home, .ap-hold, .ap-done, .ap-term-ok, .ap-tap"), { autoAlpha: 0 })
        .set(q(".ap-notice"), { y: 40, autoAlpha: 0 })
        .set(q(".ap-new"), { backgroundColor: "rgba(0,0,0,0)" })
        .set(q(".ap-check"), { scale: 0 })
        .set(q(".ap-phone"), { x: "40%", y: "4%", scale: 0.8 })
        // 1. Face ID en Wallet.
        .to(q(".ap-faceid"), { scale: 1.12, duration: 0.25, yoyo: true, repeat: 1, ease: "sine.inOut" })
        .to(q(".ap-faceid-ok"), { autoAlpha: 1, duration: 0.15 }, "-=0.1")
        .to(q(".ap-confirm"), { autoAlpha: 0, duration: 0.2 }, "+=0.1")
        .to(q(".ap-hold"), { autoAlpha: 1, duration: 0.2 }, "<")
        // 2. Se acerca a la terminal: ondas, aprobado y "Listo".
        .to(q(".ap-phone"), { x: "-14%", y: "-3%", scale: 0.8, duration: 1, ease: "power3.inOut" }, "<")
        .to(q(".ap-hold-icon"), { scale: 1.15, duration: 0.3, yoyo: true, repeat: 1 }, "-=0.4")
        .fromTo(q(".ap-wave"), { scale: 0.6, autoAlpha: 0.9 }, { scale: 1.9, autoAlpha: 0, duration: 0.55, stagger: 0.12 }, "-=0.3")
        .to(q(".ap-term-ok"), { autoAlpha: 1, duration: 0.2 }, "<0.25")
        .to(q(".ap-hold"), { autoAlpha: 0, duration: 0.15 }, "<")
        .to(q(".ap-done"), { autoAlpha: 1, duration: 0.15 }, "<")
        .to(q(".ap-check"), { scale: 1, duration: 0.35, ease: "back.out(2.2)" }, "<")
        .call(() => haptic("success"), undefined, "<")
        // 3. Se aleja de la terminal y se acerca a ti.
        .to(q(".ap-terminal"), { autoAlpha: 0, x: "-16%", duration: 0.6 }, "+=0.35")
        .to(q(".ap-phone"), { x: "0%", y: "0%", scale: 1, duration: 0.9, ease: "power3.inOut" }, "<")
        // 4. Pantalla bloqueada y llega el aviso de Kipo.
        .to(q(".ap-wallet"), { autoAlpha: 0, duration: 0.3 }, "-=0.2")
        .to(q(".ap-lock"), { autoAlpha: 1, duration: 0.3 }, "<")
        .addLabel("notice")
        .to(q(".ap-notice"), { y: 0, autoAlpha: 1, duration: 0.5, ease: "back.out(1.5)" }, "+=0.15")
        .call(() => haptic("light"), undefined, "<0.2")
        .to({}, { duration: 0.45 })
        // 5. Lo tocas: se abre Kipo desde el aviso.
        .fromTo(q(".ap-tap"), { autoAlpha: 0, scale: 1.6 }, { autoAlpha: 1, scale: 1, duration: 0.25, ease: "power2.out" })
        .to(q(".ap-notice"), { scale: 0.96, duration: 0.12 }, "<0.15")
        .addLabel("home")
        .to(q(".ap-tap"), { autoAlpha: 0, duration: 0.15 })
        .fromTo(q(".ap-home"), { autoAlpha: 0, scale: 0.4 }, { autoAlpha: 1, scale: 1, duration: 0.55, ease: "power3.out" }, "<")
        .to(q(".ap-lock"), { autoAlpha: 0, duration: 0.3 }, "<0.1")
        // 6. El gasto del mes sube y el pago nuevo se ilumina.
        .to(total, { v: 6184.09, duration: 0.8, ease: "power1.out",
                     onUpdate: () => { if (amount.current) amount.current.textContent = fmt(total.v); } })
        .fromTo(q(".ap-new"), { y: -10, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.4, ease: "back.out(1.6)" }, "<")
        .to(q(".ap-new"), { backgroundColor: "rgba(205,190,255,0.45)", duration: 0.3, yoyo: true, repeat: 1 }, ">-0.05")
        .to({}, { duration: 0.4 });
      return tl;
    };
    const watch = (tl: gsap.core.Timeline) => {
      const t = tl.time();
      setPhase(t < tl.labels.notice ? 0 : t < tl.labels.home ? 1 : 2);
    };
    const mm = gsap.matchMedia();
    // Escritorio: la sección se queda fija y el scroll avanza la historia.
    mm.add("(min-width: 768px)", () => {
      const tl = build();
      // Con la animación y no con el scroll: `scrub` sigue avanzando un momento después de parar.
      tl.eventCallback("onUpdate", () => watch(tl));
      ScrollTrigger.create({ trigger: root, start: "top top", end: "+=210%", pin: true, scrub: 0.35, anticipatePin: 1,
                            animation: tl });
    });
    // Celular: se reproduce sola al llegar.
    mm.add("(max-width: 767px)", () => {
      const tl = build();
      tl.eventCallback("onUpdate", () => watch(tl));
      ScrollTrigger.create({ trigger: root, start: "top 55%", once: true, onEnter: () => { tl.play(); } });
    });
    return () => mm.revert();
  }, { scope: ref });

  return (
    <div ref={ref} className="relative flex min-h-svh items-center overflow-hidden">
      <div aria-hidden className="mesh mesh-soft pointer-events-none absolute inset-0 opacity-70" />
      <div className="relative mx-auto flex w-full max-w-7xl flex-col items-center px-3 py-16 text-center sm:px-4">
        <h2 className="display text-[clamp(2.6rem,5vw,4.25rem)]">Pagas con Apple Pay. Kipo lo anota.</h2>
        <p className="mt-3 max-w-xl text-lg text-ink-2">
          Lo conectas una sola vez. Desde ahí, cada pago sin contacto aparece en Kipo sin que escribas nada.
        </p>

        {/* El escenario: la terminal a la izquierda y el iPhone al centro. */}
        <div className="relative mt-6 h-[440px] w-full max-w-3xl md:h-[470px]">
          <div className="absolute inset-y-0 right-[calc(50%+40px)] flex w-[38%] max-w-[178px] items-center sm:right-[calc(50%+70px)]">
            <Terminal />
          </div>
          <div className="absolute inset-0 grid place-items-center">
            <div className="ap-phone w-[min(56vw,226px)]">
              <Phone screen={<Screens amount={amount} />} />
            </div>
          </div>
        </div>

        {/* Los tres pasos en fila; se enciende el actual. */}
        <ol className="mt-6 grid w-full max-w-4xl gap-4 text-left md:grid-cols-3" aria-label="Cómo funciona">
          {STEPS.map((c, i) => (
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

/**
 * Terminal de mostrador dibujada a mano (sin marcas): cuerpo de plástico mate, pantalla con el
 * cobro, teclado y lector sin contacto. Al pagar, la pantalla pasa a "Aprobado".
 */
function Terminal() {
  const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "*", "0", "#"];
  return (
    <div className="ap-terminal relative w-full" aria-hidden>
      {/* Sombra de contacto con la mesa. */}
      <div className="absolute -bottom-3 left-[8%] right-[8%] h-6 rounded-[50%] bg-black/25 blur-md" />
      <div className="relative rounded-[30px] bg-[linear-gradient(160deg,#3a3c42,#1d1e22_55%,#141518)] p-[7%] shadow-[inset_0_1px_0_rgb(255_255_255/0.18),inset_0_-2px_6px_rgb(0_0_0/0.5),0_30px_50px_-25px_rgb(0_0_0/0.6)]">
        {/* Ranura de la impresora. */}
        <div className="mx-auto mb-[6%] h-1.5 w-[46%] rounded-full bg-black/70 shadow-[inset_0_1px_2px_rgb(0_0_0/0.8)]" />
        {/* Pantalla. */}
        <div className="relative aspect-[4/3.3] overflow-hidden rounded-[12px] bg-[#0b0d11] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.06)]">
          <div className="absolute inset-0 flex flex-col items-center justify-center px-2 text-white">
            <p className="text-[9px] font-semibold tracking-wide opacity-60">OXXO · CAJA 2</p>
            <p className="display mt-0.5 text-[26px] leading-none">$89.00</p>
            <p className="mt-0.5 text-[8px] opacity-60">MXN</p>
            <div className="relative mt-2 grid size-9 place-items-center">
              {[0, 1, 2].map((i) => (
                <span key={i} className="ap-wave absolute inset-0 rounded-full border border-white/60" />
              ))}
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round">
                <path d="M8.5 8.5a5 5 0 0 1 0 7M12 6a8.5 8.5 0 0 1 0 12M15.5 3.5a12 12 0 0 1 0 17" />
              </svg>
            </div>
            <p className="mt-1 text-[8px] opacity-70">Acerca tu tarjeta o teléfono</p>
          </div>
          <div className="ap-term-ok absolute inset-0 opacity-0 flex flex-col items-center justify-center bg-[#1f9d55] text-white">
            <svg viewBox="0 0 24 24" className="size-9" fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round">
              <path d="m6 12 4 4 8-9" />
            </svg>
            <p className="mt-1 text-[12px] font-semibold">Aprobado</p>
            <p className="text-[9px] opacity-80">$89.00 MXN</p>
          </div>
        </div>
        {/* Teclado. */}
        <div className="mt-[8%] grid grid-cols-3 gap-[5px]">
          {keys.map((k) => (
            <span key={k} className="grid h-[15px] place-items-center rounded-[5px] bg-[linear-gradient(#2e3036,#24262b)] text-[8px] font-semibold text-white/80 shadow-[inset_0_1px_0_rgb(255_255_255/0.1),0_1px_1px_rgb(0_0_0/0.6)]">{k}</span>
          ))}
          {["#e5484d", "#f5a524", "#30a46c"].map((c) => (
            <span key={c} className="h-[15px] rounded-[5px] shadow-[inset_0_1px_0_rgb(255_255_255/0.25),0_1px_1px_rgb(0_0_0/0.6)]" style={{ background: c }} />
          ))}
        </div>
      </div>
    </div>
  );
}

/** Las pantallas del iPhone en la secuencia: Wallet, pantalla bloqueada con el aviso e Inicio. */
function Screens({ amount }: { amount: React.RefObject<HTMLSpanElement | null> }) {
  return (
    <div className="absolute inset-0 text-left text-[10px]" role="img"
         aria-label="Pago con Apple Pay en una terminal, notificación de Kipo con MXN 89.00 en Oxxo e Inicio de Kipo con el pago registrado.">
      {/* Wallet. */}
      <div className="ap-wallet absolute inset-0 flex flex-col items-center bg-black px-[8%] pt-[20%] text-white">
        <div className="aspect-[1.586] w-full rounded-[11px] bg-[linear-gradient(135deg,#8a97b0,#4a5677_55%,#2f3854)] p-[6%] shadow-[0_10px_24px_-8px_rgb(0_0_0/0.8)]">
          <div className="flex h-full flex-col justify-between">
            <p className="text-[11px] font-semibold">BBVA Azul</p>
            <p className="self-end text-[9px] opacity-80">•••• 4321</p>
          </div>
        </div>
        <div className="relative mt-[22%] grid w-full place-items-center">
          {/* Face ID. */}
          <div className="ap-confirm col-start-1 row-start-1 flex flex-col items-center">
            <span className="ap-faceid relative grid size-12 place-items-center">
              <svg viewBox="0 0 48 48" className="absolute inset-0" fill="none" stroke="#fff" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 16V10a4 4 0 0 1 4-4h6M32 6h6a4 4 0 0 1 4 4v6M42 32v6a4 4 0 0 1-4 4h-6M16 42h-6a4 4 0 0 1-4-4v-6" />
                <path d="M17 18v3M31 18v3M24 18v8h-2M18 31c3 3 9 3 12 0" />
              </svg>
              <svg viewBox="0 0 48 48" className="ap-faceid-ok absolute inset-0 opacity-0" fill="none" stroke="#34c759" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 16V10a4 4 0 0 1 4-4h6M32 6h6a4 4 0 0 1 4 4v6M42 32v6a4 4 0 0 1-4 4h-6M16 42h-6a4 4 0 0 1-4-4v-6" />
                <path d="M17 18v3M31 18v3M24 18v8h-2M18 31c3 3 9 3 12 0" />
              </svg>
            </span>
            <p className="mt-2 text-[11px] font-semibold">Pagar con Face ID</p>
          </div>
          {/* Acércalo al lector. */}
          <div className="ap-hold col-start-1 row-start-1 flex flex-col items-center opacity-0">
            <span className="ap-hold-icon grid size-12 place-items-center rounded-full border-2 border-white/80">
              <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
                <path d="M8.5 8.5a5 5 0 0 1 0 7M12 6a8.5 8.5 0 0 1 0 12M15.5 3.5a12 12 0 0 1 0 17" />
              </svg>
            </span>
            <p className="mt-2 text-center text-[11px] font-semibold leading-tight">Acércalo<br />al lector</p>
          </div>
          {/* Listo. */}
          <div className="ap-done col-start-1 row-start-1 flex flex-col items-center opacity-0">
            <span className="ap-check grid size-12 place-items-center rounded-full bg-[#34c759]">
              <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="#fff" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
                <path d="m6 12 4 4 8-9" />
              </svg>
            </span>
            <p className="mt-2 text-[11px] font-semibold">Listo</p>
          </div>
        </div>
      </div>

      {/* Pantalla bloqueada con el aviso de Kipo. */}
      <div className="ap-lock absolute inset-0 opacity-0 overflow-hidden bg-[#141826] text-white">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(80%_55%_at_20%_15%,#2f6b5e,transparent_70%),radial-gradient(70%_60%_at_90%_30%,#4b3f99,transparent_70%),radial-gradient(60%_50%_at_40%_95%,#6e3d2e,transparent_70%)] opacity-90" />
        <div className="relative flex flex-col items-center pt-[17%]">
          <p className="text-[10px] font-semibold opacity-85">martes 22 de diciembre</p>
          <p className="display text-[52px] leading-[0.95] tracking-tight">9:41</p>
        </div>
        <div className="ap-notice absolute inset-x-[4%] top-[56%] flex items-start gap-2 rounded-[16px] bg-white/75 p-2.5 text-[#1c1c1e] shadow-[0_10px_30px_-10px_rgb(0_0_0/0.6)] backdrop-blur-xl">
          <Image src="/app-icon.png" alt="" aria-hidden width={28} height={28} className="size-7 shrink-0 rounded-[7px]" />
          <span className="min-w-0 flex-1">
            <span className="flex justify-between gap-2 text-[10px]"><b className="truncate font-semibold">Anotado en Kipo</b><span className="shrink-0 opacity-50">ahora</span></span>
            <span className="block text-[10px] leading-snug opacity-75">MXN 89.00 en Oxxo. Tócalo para clasificarlo.</span>
          </span>
          {/* El dedo que lo toca. */}
          <span className="ap-tap opacity-0 pointer-events-none absolute left-1/2 top-1/2 size-9 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/60 shadow-[0_0_0_6px_rgb(255_255_255/0.25)]" />
        </div>
        <div className="absolute inset-x-0 bottom-[3%] mx-auto h-1 w-[34%] rounded-full bg-white/80" />
      </div>

      {/* Inicio de Kipo con el movimiento nuevo (se abre desde el aviso). */}
      <div className="ap-home absolute inset-0 opacity-0 origin-[50%_60%] bg-[var(--bg)] text-ink">
        <div aria-hidden className="mesh absolute inset-x-0 top-0 h-[60%]" />
        <div className="relative flex flex-col items-center px-[5%] pt-[18%]">
          <Kipo stage="sprout" mood="happy" className="w-[38%]" title="Kipo" />
          <p className="mt-2 text-[10px] text-ink-2">gastado en diciembre</p>
          <p className="display mt-1 text-[26px] leading-none">
            <span className="text-[13px] text-ink-3">MXN </span><span ref={amount}>6,095.09</span>
          </p>
          <div className="mt-[14%] w-full">
            <div className="flex justify-between text-[10px] text-ink-2"><span>hoy</span><span>−MXN 89.00</span></div>
            <div className="ap-new glass mt-2 flex items-center gap-1.5 rounded-[14px] p-2">
              <span className="grid size-6 shrink-0 place-items-center rounded-[8px] bg-[color-mix(in_srgb,var(--ink)_8%,transparent)] text-[13px]">?</span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[11px] font-semibold">Oxxo</span>
                <span className="block truncate text-[9px] text-ink-2">por clasificar</span>
              </span>
              <span className="shrink-0 whitespace-nowrap text-[10px] font-semibold">−MXN 89.00</span>
            </div>
            <div className="mt-4 flex justify-between text-[10px] text-ink-2"><span>ayer</span><span>+MXN 18,871.00</span></div>
            {[["Nómina", "ingreso", "+MXN 19,000.00", "text-[var(--positive)]"], ["Spotify", "suscripciones", "−MXN 129.00", ""]].map(([n, c, v, cls]) => (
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
    </div>
  );
}
