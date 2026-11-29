import type { Metadata } from "next";
import Link from "next/link";
import { Contact, LegalPage } from "@/components/Legal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Términos y condiciones",
  description: "Lo que aceptas al usar Kipo: tu cuenta, cómo funciona el registro con Apple Pay, tus datos y lo que la app hace y no hace por ti.",
  alternates: { canonical: "/terminos/" },
};

export default function Terminos() {
  return (
    <LegalPage
      title="Términos y condiciones"
      intro={<p>Estos términos explican cómo funciona Kipo y lo que esperamos unos de otros. Al usar
        la app aceptas estos términos y el <Link href="/privacidad/">aviso de privacidad</Link>.</p>}>
      <section>
        <h2>Qué es Kipo</h2>
        <p>Kipo es una app de {site.company} para llevar tus gastos, tus tarjetas de crédito y lo que te
          deben tus amigos. Es una herramienta de organización: <strong>no es un banco, no mueve
          dinero y no da asesoría financiera</strong>. Las decisiones sobre tu dinero son tuyas.</p>
      </section>

      <section>
        <h2>Tu cuenta</h2>
        <p>Entras con Apple o Google. Eres responsable de lo que pase en tu cuenta y de guardar tu
          código de recuperación: sin él y sin tu Llavero de iCloud, ni nosotros podemos recuperar tus
          datos, porque van cifrados.</p>
      </section>

      <section>
        <h2>Lo que calcula Kipo</h2>
        <p>Los montos, fechas y recomendaciones (cuánto pagar, qué tarjeta usar) salen de lo que tú
          capturas. Si un dato está mal o tu banco cambia sus condiciones, el cálculo puede no
          coincidir. Revisa siempre tu estado de cuenta antes de pagar.</p>
      </section>

      <section>
        <h2>Registro con Apple Pay</h2>
        <p>Depende de una automatización de la app Atajos de Apple. Si iOS no la ejecuta o tu banco
          tarda en enviar el pago, un movimiento puede no registrarse; en ese caso puedes anotarlo a
          mano.</p>
      </section>

      <section>
        <h2>Uso correcto</h2>
        <ul>
          <li>Usa Kipo para tus finanzas personales y de forma legal.</li>
          <li>No intentes acceder a cuentas o datos de otras personas ni afectar el servicio.</li>
        </ul>
      </section>

      <section>
        <h2>Precio</h2>
        <p>Hoy Kipo es gratis. Si algún día agregamos funciones de pago, te lo diremos antes y se
          cobrarán a través de la App Store.</p>
      </section>

      <section>
        <h2>Propiedad</h2>
        <p>Kipo, su personaje, su diseño y su código son de {site.company}. Tus datos son tuyos.</p>
      </section>

      <section>
        <h2>Responsabilidad</h2>
        <p>Hacemos lo posible para que Kipo funcione bien y tus datos estén seguros, pero la app se
          ofrece tal como es. En la medida que la ley lo permita, {site.company} no responde por
          pérdidas derivadas de decisiones financieras, de fallas de servicios de terceros (como iOS,
          Atajos o tu banco) o de datos capturados con errores.</p>
      </section>

      <section>
        <h2>Terminar</h2>
        <p>Puedes dejar de usar Kipo y borrar tu cuenta cuando quieras desde la app. Podemos suspender
          una cuenta que se use para dañar el servicio o a otras personas.</p>
      </section>

      <section>
        <h2>App Store</h2>
        <p>Kipo se distribuye en la App Store, así que también aplica el Contrato de licencia de
          usuario final estándar de Apple. Apple no es responsable de Kipo ni de darle soporte.</p>
      </section>

      <section>
        <h2>Cambios y ley aplicable</h2>
        <p>Si cambiamos estos términos publicaremos la versión nueva aquí con su fecha. Se rigen por
          las leyes de México.</p>
      </section>

      <section>
        <h2>Contacto</h2>
        <p>Escríbenos a <Contact />.</p>
      </section>
    </LegalPage>
  );
}
