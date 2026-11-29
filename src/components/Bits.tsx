import Image from "next/image";

/** Notificación de iOS en vidrio, con el ícono de Kipo. */
export function Notice({ title, body, time, dim }: { title: string; body: string; time: string; dim?: boolean }) {
  return (
    <div className={`glass lift flex items-start gap-3 rounded-[28px] p-4 shadow-[0_20px_40px_-24px_rgb(0_0_0/0.35)] ${dim ? "opacity-75" : ""}`}>
      <Image src="/app-icon.png" alt="" aria-hidden width={44} height={44} className="size-11 shrink-0 rounded-[11px]" />
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-2">
          <p className="font-semibold">{title}</p>
          <p className="shrink-0 text-xs text-ink-3">{time}</p>
        </div>
        <p className="text-[15px] leading-snug text-ink-2">{body}</p>
      </div>
    </div>
  );
}

/** Widget cuadrado de Inicio: etiqueta, dato grande y una línea corta. */
export function Widget({ label, value, detail }: { label: string; value: string; detail: string }) {
  return (
    <div className="glass rounded-[24px] p-5 shadow-[0_24px_50px_-26px_rgb(0_0_0/0.4)]">
      <p className="text-sm text-ink-2">{label}</p>
      <p className="display mt-4 text-[clamp(1.3rem,2.4vw,1.75rem)]">{value}</p>
      <p className="mt-2 text-sm text-ink-2">{detail}</p>
    </div>
  );
}
