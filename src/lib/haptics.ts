"use client";

/**
 * Hápticos en la web, como los de la app.
 * - Android (Chrome): `navigator.vibrate` con patrones cortos.
 * - iPhone (Safari 18+): no hay API; se usa el interruptor nativo (`<input switch>`), que vibra al
 *   cambiar. Solo funciona dentro de un toque del usuario; fuera de eso no hace nada.
 * - Escritorio: no hace nada.
 */
export type HapticKind = "selection" | "light" | "medium" | "success" | "warning";

const VIBRATE: Record<HapticKind, number | number[]> = {
  selection: 6,
  light: 10,
  medium: 18,
  success: [10, 70, 14],
  warning: [16, 90, 16],
};

/** Cuántos golpes da cada tipo en iPhone, donde no hay intensidad. */
const IOS_TAPS: Record<HapticKind, number> = { selection: 1, light: 1, medium: 1, success: 2, warning: 2 };

let iosLabel: HTMLLabelElement | null = null;

function iosSwitch() {
  if (iosLabel?.isConnected) return iosLabel;
  const input = document.createElement("input");
  input.type = "checkbox";
  input.setAttribute("switch", "");
  input.id = "kipo-haptic";
  const label = document.createElement("label");
  label.htmlFor = input.id;
  for (const el of [input, label]) {
    el.setAttribute("aria-hidden", "true");
    el.tabIndex = -1;
    Object.assign(el.style, { position: "fixed", left: "-9999px", width: "1px", height: "1px", opacity: "0", pointerEvents: "none" });
  }
  document.body.append(input, label);
  iosLabel = label;
  return label;
}

const isIOS = () =>
  /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

export function haptic(kind: HapticKind = "light") {
  if (typeof window === "undefined") return;
  // Antes del primer toque el navegador bloquea la vibración y lo reporta como error en consola.
  if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return;
  try {
    if (typeof navigator.vibrate === "function" && !isIOS()) {
      navigator.vibrate(VIBRATE[kind]);
      return;
    }
    if (isIOS()) {
      const label = iosSwitch();
      label.click();
      if (IOS_TAPS[kind] > 1) setTimeout(() => label.click(), 90);
    }
  } catch {
    // Sin háptico: nunca debe romper la página.
  }
}
