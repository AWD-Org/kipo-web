"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { haptic } from "@/lib/haptics";

/* ───────────────────────── Preguntas ───────────────────────── */

const FAQ = [
  { q: "¿Cuánto cuesta?", a: "Hoy Kipo es gratis." },
  { q: "¿Tengo que conectar mi banco?", a: "No. Kipo nunca te pide acceso a tu banco, números de tarjeta ni contraseñas. De cada tarjeta solo guarda el nombre que le pongas y sus fechas." },
  { q: "¿Cómo funciona el registro con Apple Pay?", a: "Kipo te guía para crear una automatización en la app Atajos de tu iPhone. Desde ese momento, cada pago sin contacto con Apple Pay se anota solo en Kipo, con el monto, el comercio y la moneda." },
  { q: "¿Alguien más puede ver mis datos?", a: "No. Tus movimientos se cifran en tu iPhone antes de respaldarse y la llave es tuya: vive en tu Llavero de iCloud y en tu código de recuperación. Ni nosotros podemos leerlos. Sin anuncios y sin rastreo." },
  { q: "¿Por qué necesito una cuenta?", a: "Para que tu respaldo vaya contigo. Entras con Apple o con Google, sin contraseñas nuevas, y si cambias de iPhone tus datos regresan." },
  { q: "¿Funciona sin internet?", a: "Sí. Todo se guarda primero en tu iPhone, al instante, y el respaldo se sube cuando vuelve la señal." },
  { q: "¿Y si pago en otra moneda?", a: "Kipo guarda el pago en la moneda en que lo hiciste y te lo muestra en la tuya con el tipo de cambio de ese día. Si tu banco cobró otra cantidad, la corriges y esa es la que cuenta." },
  { q: "¿Puedo cambiar de Kipo?", a: "Sí, cuando quieras, desde Ajustes. Lo que ya creció pasa a la planta nueva y conservas tus flores." },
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
              <button type="button" onClick={() => { haptic("selection"); setOpen(isOpen ? null : i); }} aria-expanded={isOpen}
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
