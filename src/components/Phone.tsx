import Image from "next/image";
import type { ReactNode } from "react";

type Props = {
  /** Captura de la app (claro y, si hay, oscuro). Sin `light`, la pantalla es `screen`. */
  light?: string;
  dark?: string;
  alt?: string;
  /** Pantalla hecha a mano (en vez de una captura). */
  screen?: ReactNode;
  /** Algo encima de la pantalla, en porcentajes de la captura (animaciones). */
  overlay?: ReactNode;
  priority?: boolean;
  className?: string;
};

/**
 * Hueco de la pantalla dentro del marco oficial de Apple (iPhone 18 Pro, 1350 × 2760):
 * x 72–1277, y 69–2690. Mide lo mismo que una captura de la app (2.17 de alto por ancho).
 */
const SCREEN = {
  left: `${(72 / 1350) * 100}%`,
  top: `${(69 / 2760) * 100}%`,
  width: `${(1206 / 1350) * 100}%`,
  height: `${(2622 / 2760) * 100}%`,
};

/**
 * iPhone con una captura real de Kipo dentro del marco oficial de Apple (Apple Design Resources,
 * Product Bezels, plata). Va de frente y sin deformarlo, como pide la licencia de Apple.
 * La sombra es una capa aparte (no un filtro), para no repintar mientras la pantalla se anima.
 */
export function Phone({ light, dark, alt = "", screen, overlay, priority, className = "" }: Props) {
  return (
    <div className={`relative mx-auto aspect-[1350/2760] w-full ${className}`}>
      <div aria-hidden className="absolute inset-[1.5%_1.6%_1%] rounded-[17%/8.3%] shadow-[0_40px_80px_-30px_rgb(0_0_0/0.45),0_18px_36px_-18px_rgb(0_0_0/0.3)]" />
      <div className="absolute overflow-hidden rounded-[15.5%/7.1%] bg-black" style={SCREEN}>
        {light ? (
          <>
            <Image src={light} alt={alt} fill priority={priority} sizes="(max-width: 768px) 70vw, 320px"
                   className={dark ? "object-cover [[data-theme=dark]_&]:opacity-0" : "object-cover"} />
            {dark && (
              <Image src={dark} alt="" aria-hidden fill sizes="(max-width: 768px) 70vw, 320px"
                     className="object-cover opacity-0 [[data-theme=dark]_&]:opacity-100" />
            )}
          </>
        ) : screen}
        {overlay}
      </div>
      <Image src="/devices/iphone-18-pro-silver.webp" alt="" aria-hidden fill priority={priority}
             sizes="(max-width: 768px) 75vw, 340px" className="pointer-events-none select-none" />
    </div>
  );
}
