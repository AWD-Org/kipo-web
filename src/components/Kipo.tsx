import type { SVGProps } from "react";

/** Etapas de Kipo (normal), igual que en la app: semilla → brote → plántula → rizo alto → flor. */
export type KipoStage = "seed" | "sprout" | "seedling" | "growing" | "bloom";
export type KipoMood = "normal" | "attentive" | "happy" | "surprised" | "wink";

const STAGES: KipoStage[] = ["seed", "sprout", "seedling", "growing", "bloom"];
const atLeast = (stage: KipoStage, min: KipoStage) => STAGES.indexOf(stage) >= STAGES.indexOf(min);

/** Tallo y hojas: los mismos trazos que `KipoStemShape` (lienzo de 100 × 96). */
function stem(stage: KipoStage) {
  const paths: string[] = [];
  if (stage === "sprout") paths.push("M50 55 Q53 51 51 48 Q48 46 46 49");
  if (stage === "seedling") paths.push("M50 55 C53 50 47 46 49 41");
  if (atLeast(stage, "growing")) paths.push("M50 55 C54 49 45 44 48 37");
  if (atLeast(stage, "seedling")) paths.push("M50 47 Q58 46 60 39 Q53 38 50 47");
  if (atLeast(stage, "growing")) paths.push("M48 42 Q41 42 39 36 Q45 35 48 42");
  return paths;
}

/** Pétalos redondos alrededor del centro de la flor (`KipoBlossomShape`). */
const PETALS = [-90, -18, 54, 126, 198].map((a) => {
  const r = (a * Math.PI) / 180;
  return { cx: 48 + 5 * Math.cos(r), cy: 32 + 5 * Math.sin(r) };
});

type Props = SVGProps<SVGSVGElement> & {
  stage?: KipoStage;
  mood?: KipoMood;
  /** Grosor del trazo en el lienzo de 100: 3.2 como en la app. */
  weight?: number;
  animated?: boolean;
  /** Hacia dónde mira (−1 a 1 en cada eje): los ojos se mueven un poco. */
  look?: { x: number; y: number };
  title?: string;
};

/** Kipo: un arco de un solo trazo con dos ojos y su planta arriba. Toma el color del texto. */
export function Kipo({ stage = "sprout", mood = "normal", weight = 3.2, animated = true,
                       look = { x: 0, y: 0 }, title = "Kipo", ...rest }: Props) {
  const base = mood === "attentive" ? [[45, 73], [59, 73]] : [[43, 76], [57, 76]];
  const dx = look.x * 2.6;
  const dy = look.y * 1.8;
  return (
    <svg viewBox="12 14 76 76" fill="none" stroke="currentColor" strokeWidth={weight}
         strokeLinecap="round" strokeLinejoin="round" role="img" aria-label={title} {...rest}>
      <title>{title}</title>
      <g className={animated ? "kipo-sway" : undefined}>
        <path d="M25 86 L25 80 A25 25 0 0 1 75 80 L75 86" />
        {stem(stage).map((d) => <path key={d} d={d} />)}
        {stage === "bloom" && (
          <g stroke="var(--flower)" strokeWidth={weight * 0.6}>
            {PETALS.map((p) => <circle key={`${p.cx}`} cx={p.cx} cy={p.cy} r={3.1} />)}
          </g>
        )}
        <g style={{ transform: `translate(${dx}px, ${dy}px)`, transition: "transform 0.18s ease-out" }}>
          {mood === "happy" && (
            <>
              <path d="M39.5 77.5 Q43 72.5 46.5 77.5" />
              <path d="M53.5 77.5 Q57 72.5 60.5 77.5" />
            </>
          )}
          {mood === "wink" && (
            <>
              <circle cx={43} cy={76} r={2.5} fill="currentColor" stroke="none" />
              <path d="M53.5 77.5 Q57 72.5 60.5 77.5" />
            </>
          )}
          {mood === "surprised" && (
            <>
              <circle cx={43} cy={76} r={3.4} />
              <circle cx={57} cy={76} r={3.4} />
            </>
          )}
          {(mood === "normal" || mood === "attentive") && (
            <g className={animated ? "kipo-blink" : undefined} fill="currentColor" stroke="none">
              {base.map(([cx, cy]) => <circle key={cx} cx={cx} cy={cy} r={2.5} />)}
            </g>
          )}
        </g>
      </g>
    </svg>
  );
}
