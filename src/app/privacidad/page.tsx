import type { Metadata } from "next";
import { Contact, LegalPage } from "@/components/Legal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Aviso de privacidad",
  description: "Qué datos usa Kipo, para qué y cómo los cuidamos: tu información financiera se cifra en tu iPhone y ni nosotros podemos leerla.",
  alternates: { canonical: "/privacidad/" },
};

export default function Privacidad() {
  return (
    <LegalPage
      title="Aviso de privacidad"
      intro={<p>Kipo es una app para iPhone que te ayuda a llevar tus gastos y tus tarjetas. Aquí te
        contamos, sin vueltas, qué datos usa, para qué y cómo los cuidamos.</p>}>
      <section>
        <h2>Quiénes somos</h2>
        <p>Kipo es un producto de {site.company}, una startup mexicana. Somos responsables de los
          datos personales que tratamos a través de la app y de este sitio. Para cualquier tema de
          privacidad escríbenos a <Contact />.</p>
      </section>

      <section>
        <h2>La idea principal</h2>
        <p>Lo que registras en Kipo (gastos, ingresos, tarjetas, límites, deudas con amigos y el
          progreso de tu Kipo) <strong>se cifra en tu iPhone antes de respaldarse</strong>. La llave
          vive en tu Llavero de iCloud y en tu código de recuperación, no en nuestros servidores.
          Por eso ni nosotros ni nuestros proveedores podemos leer tu información financiera.</p>
      </section>

      <section>
        <h2>Qué datos usamos</h2>
        <ul>
          <li><strong>Tu cuenta:</strong> el correo y el identificador que nos comparte Apple o Google al
            iniciar sesión y, si entras con Google, tu nombre. Con Apple puedes ocultar tu correo.</li>
          <li><strong>Lo que tú capturas:</strong> movimientos, tarjetas (solo su nombre, color y
            fechas de corte y pago), límites, deudas y ajustes. Se guarda en tu iPhone y se respalda
            cifrado.</li>
          <li><strong>Pagos con Apple Pay:</strong> si activas el atajo, iOS le pasa a Kipo el monto, el
            comercio y el nombre de la tarjeta de cada pago sin contacto. Tú decides activarlo y lo
            puedes apagar cuando quieras.</li>
          <li><strong>Datos técnicos mínimos:</strong> cuándo se sincronizó tu respaldo y cuántos
            registros tiene, para que funcione.</li>
          <li><strong>Reportes de errores:</strong> si Kipo se cierra de forma inesperada, se manda un
            reporte técnico (modelo de iPhone, versión de iOS y de Kipo, y en qué parte del código
            falló) para poder arreglarlo. No lleva tu nombre, tu correo ni tus montos, y no se liga a
            tu cuenta.</li>
        </ul>
        <p>Kipo <strong>no</strong> pide números de tarjeta, CLABE, contraseñas bancarias ni acceso a
          tus cuentas.</p>
      </section>

      <section>
        <h2>Para qué los usamos</h2>
        <ul>
          <li>Crear tu cuenta e iniciar sesión.</li>
          <li>Guardar y respaldar tu información para que no la pierdas al cambiar de iPhone.</li>
          <li>Mostrarte cuánto llevas gastado, cuánto pagar de tus tarjetas y qué tarjeta conviene usar.</li>
          <li>Enviarte los avisos que tú enciendas. Se programan en tu iPhone; no salen de nuestros servidores.</li>
          <li>Encontrar y arreglar errores de la app.</li>
          <li>Responderte si nos escribes.</li>
        </ul>
        <p>No vendemos tus datos, no mostramos anuncios y no te rastreamos entre apps ni sitios.</p>
      </section>

      <section>
        <h2>Con quién los compartimos</h2>
        <p>Solo con los servicios que hacen funcionar Kipo:</p>
        <ul>
          <li><strong>Google Firebase:</strong> inicio de sesión, el respaldo cifrado y los reportes
            de errores (Crashlytics).</li>
          <li><strong>Apple y Google:</strong> el inicio de sesión que tú eliges.</li>
          <li><strong>Vercel:</strong> aloja este sitio web.</li>
        </ul>
        <p>Tus datos pueden guardarse en servidores fuera de México. También los compartiríamos con
          una autoridad si la ley nos obliga.</p>
      </section>

      <section>
        <h2>Inteligencia artificial</h2>
        <p>Hoy Kipo no envía tus datos a ningún servicio de inteligencia artificial. Si en el futuro
          agregamos una función así, te diremos qué se envía y a quién, y solo funcionará si tú lo
          aceptas.</p>
      </section>

      <section>
        <h2>Tu control</h2>
        <ul>
          <li><strong>Ver, corregir y exportar:</strong> todo desde la app; puedes exportar tus movimientos en CSV.</li>
          <li><strong>Borrar tu cuenta:</strong> en Ajustes, toca tu correo y luego “Borrar mi cuenta”.
            Se borran tu cuenta y tus datos, en la nube y en tu iPhone.</li>
          <li><strong>Tus derechos de acceso, rectificación, cancelación u oposición</strong> también los
            puedes ejercer escribiendo a <Contact /> desde el correo de tu cuenta.</li>
        </ul>
      </section>

      <section>
        <h2>Cuánto tiempo los guardamos</h2>
        <p>Mientras tengas tu cuenta. Al borrarla eliminamos tu información; puede quedar en
          respaldos de nuestros proveedores por un tiempo breve antes de borrarse por completo.</p>
      </section>

      <section>
        <h2>Menores de edad</h2>
        <p>Kipo está pensada para mayores de 18 años.</p>
      </section>

      <section>
        <h2>Cambios</h2>
        <p>Si cambiamos este aviso, publicaremos la versión nueva aquí con su fecha y, si el cambio es
          importante, te avisaremos en la app.</p>
      </section>
    </LegalPage>
  );
}
