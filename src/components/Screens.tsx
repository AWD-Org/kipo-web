import { Phone } from "./Phone";
import { Rise, SplitReveal } from "./Motion";

/** Capturas reales de la app, con datos de ejemplo; cada una tiene su versión "-oscuro" para el tema oscuro. En escritorio, la de en medio va al frente. */
const SCREENS = [
  { src: "/screens/registrar.webp", title: "Registrar", body: "Monto, tarjeta y categoría.", lift: "lg:mt-28",
    alt: "Registrar un gasto de MXN 289.50 en comida, con BBVA Azul, hoy y de contado." },
  { src: "/screens/tarjetas.webp", title: "Tarjetas", body: "Qué pagar y antes de cuándo.", lift: "lg:mt-12",
    alt: "Tarjeta BBVA Azul: MXN 2,513.25 para no generar intereses, corte el 15 de diciembre y pago antes del 5 de enero." },
  { src: "/screens/estadisticas.webp", title: "Estadísticas", body: "Tu mes, día por día.", lift: "",
    alt: "Estadísticas de diciembre: MXN 6,095.09 gastados, ingresos, balance, suscripciones y gasto por día." },
  { src: "/screens/amigos.webp", title: "Amigos", body: "Quién te debe y a quién le debes.", lift: "lg:mt-12",
    alt: "Amigos: te deben MXN 1,574.00 entre Ana y Luis, y le debes MXN 180.00 a Mariana." },
  { src: "/screens/kipo.webp", title: "Tu Kipo", body: "Sus puntos y tu mes con él.", lift: "lg:mt-28",
    alt: "Detalle de Kipo: plántula con 52 de 100 puntos, agua, sol, vitaminas y flores, y el calendario del mes." },
];

/** La app por dentro. En celular y tableta se desliza de lado; en escritorio se ven las cinco. */
export function Screens() {
  return (
    <div className="relative overflow-hidden py-24 md:py-36">
      <div aria-hidden className="mesh mesh-soft pointer-events-none absolute inset-0 opacity-70" />
      <div className="relative mx-auto w-full max-w-7xl">
        <div className="px-3 text-center sm:px-4">
          <SplitReveal className="display text-[clamp(2.6rem,5vw,4.25rem)]">Así se ve por dentro.</SplitReveal>
          <p className="mx-auto mt-4 max-w-xl text-lg text-ink-2">Cada pantalla responde una pregunta sobre tu dinero.</p>
        </div>
        <Rise className="mt-14">
          <ul aria-label="Pantallas de Kipo" tabIndex={0}
              className="flex snap-x snap-mandatory gap-5 overflow-x-auto px-[18vw] pb-10 [scrollbar-width:none] focus-visible:rounded-[28px] sm:px-[30vw] lg:grid lg:grid-cols-5 lg:gap-6 lg:overflow-visible lg:px-4 [&::-webkit-scrollbar]:hidden">
            {SCREENS.map((s) => (
              <li key={s.src} className={`w-[64vw] max-w-[280px] shrink-0 snap-center lg:w-auto lg:max-w-none ${s.lift}`}>
                <Phone light={s.src} dark={s.src.replace(".webp", "-oscuro.webp")} alt={s.alt} />
                <h3 className="mt-6 text-center text-lg font-semibold">{s.title}</h3>
                <p className="mt-1 text-center text-sm text-ink-2">{s.body}</p>
              </li>
            ))}
          </ul>
        </Rise>
      </div>
    </div>
  );
}
