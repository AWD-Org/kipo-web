"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { motion } from "motion/react";
import { haptic } from "@/lib/haptics";
import { site } from "@/lib/site";

/** La marca: "kipo" en Bricolage display con el ® en lugar del punto, como en la app. */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`display inline-flex items-start tracking-tight ${className}`} aria-label="Kipo">
      kipo<span aria-hidden className="ml-[0.04em] mt-[0.12em] text-[0.32em] font-bold">®</span>
    </span>
  );
}

type Theme = "light" | "dark";

/** Claro / oscuro: sigue al sistema hasta que eliges uno; lo recuerda en este navegador. */
function subscribeTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

export function ThemeToggle() {
  // El tema vive en <html data-theme>; el botón solo lo lee y lo cambia.
  const theme = useSyncExternalStore(subscribeTheme,
    () => (document.documentElement.dataset.theme as Theme) ?? "light", () => null);

  function toggle() {
    haptic("selection");
    const next: Theme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("kipo-theme", next); } catch {}
  }

  const dark = theme === "dark";
  return (
    <button type="button" onClick={toggle}
            className="glass grid size-11 place-items-center rounded-full text-ink transition-transform active:scale-95"
            aria-label={dark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}>
      <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={1.8}
           strokeLinecap="round" aria-hidden>
        {dark ? (
          <>
            <circle cx="12" cy="12" r="4.2" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
              <line key={a} x1="12" y1="2.8" x2="12" y2="4.6" transform={`rotate(${a} 12 12)`} />
            ))}
          </>
        ) : (
          <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
        )}
      </svg>
    </button>
  );
}

/** Script que corre antes de pintar: evita el destello del tema equivocado. */
export const themeScript = `document.documentElement.classList.add("js");try{var t=localStorage.getItem("kipo-theme");if(!t){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=t}catch(e){}`;

export function Header() {
  // Transparente sobre el mesh; al bajar, un desvanecido al color de fondo para que nada se encime.
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-50 before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:-z-10 before:h-24 before:bg-gradient-to-b before:from-bg before:from-45% before:to-transparent before:transition-opacity before:duration-300 ${scrolled ? "before:opacity-100" : "before:opacity-0"}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-3 py-3 sm:px-4">
        <Link href="/" className="rounded-full text-[28px]" aria-label="Kipo, inicio">
          <Wordmark />
        </Link>
        <ThemeToggle />
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-[var(--hairline)]">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-3 py-12 sm:flex-row sm:items-end sm:justify-between sm:px-4">
        <div className="space-y-2">
          <Wordmark className="text-[32px]" />
          <p className="text-sm text-ink-2">Un producto de {site.company}, hecho en México.</p>
        </div>
        <nav aria-label="Legal" className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-2">
          <Link className="rounded hover:text-ink" href="/soporte/">Soporte</Link>
          <Link className="rounded hover:text-ink" href="/privacidad/">Aviso de privacidad</Link>
          <Link className="rounded hover:text-ink" href="/terminos/">Términos</Link>
          <a className="rounded hover:text-ink" href={`mailto:${site.email}`}>{site.email}</a>
        </nav>
      </div>
      <p className="mx-auto max-w-7xl px-3 pb-10 text-xs text-ink-2 sm:px-4">
        © 2026 {site.company} · Desarrollado por AMOXTLI®
      </p>
    </footer>
  );
}

/** El botón de la App Store. Mientras la app no esté publicada, avisa que viene pronto. */
export function AppStoreButton({ size = "lg" }: { size?: "lg" | "md" }) {
  const [soon, setSoon] = useState(0);
  const pad = size === "lg" ? "h-14 px-6 text-base" : "h-12 px-5 text-sm";
  const content = (
    <>
      <svg viewBox="0 0 17 20" className="size-5 shrink-0" fill="currentColor" aria-hidden>
        <path d="M14.1 10.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.3-.9C3.7 4.8 2.1 5.8 1.2 7.3-.6 10.4.7 15 2.5 17.6c.9 1.3 1.9 2.7 3.2 2.6 1.3 0 1.8-.8 3.3-.8s2 .8 3.3.8c1.4 0 2.2-1.3 3.1-2.6 1-1.5 1.4-2.9 1.4-3-.1 0-2.7-1-2.7-4ZM11.6 3c.7-.9 1.2-2 1.1-3.2-1 0-2.3.7-3 1.6-.7.8-1.3 2-1.1 3.1 1.1.1 2.3-.6 3-1.5Z"/>
      </svg>
      <span className="relative font-semibold">
        {site.appStoreUrl ? "Descargar en la App Store" : "Muy pronto en la App Store"}
        {!site.appStoreUrl && soon > 0 && (
          <motion.span key={soon} aria-hidden className="pointer-events-none absolute inset-x-0 -top-12 whitespace-nowrap text-center text-sm font-semibold text-ink"
                       initial={{ opacity: 0, y: 8 }} animate={{ opacity: [0, 1, 1, 0], y: [8, 0, 0, -6] }}
                       transition={{ duration: 2, times: [0, 0.15, 0.8, 1] }}>
            Ya casi está lista
          </motion.span>
        )}
      </span>
    </>
  );
  const cls = `lift inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-brand text-on-brand ${pad}`;
  if (site.appStoreUrl) return <a href={site.appStoreUrl} onClick={() => haptic("medium")} className={cls}>{content}</a>;
  // Todavía no está publicada: al tocarlo responde con un empujón, un háptico y "Ya casi está lista".
  return (
    <motion.button type="button" className={cls}
                   whileTap={{ scale: 0.95 }}
                   animate={soon ? { x: [0, -5, 5, -3, 3, 0] } : undefined} key={soon}
                   transition={{ duration: 0.4 }}
                   onClick={() => { haptic("warning"); setSoon((n) => n + 1); }}>
      {content}
    </motion.button>
  );
}
