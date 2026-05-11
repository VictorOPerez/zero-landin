import type { Metadata } from 'next';
import AuroraBackground from '../../../components/sections/AuroraBackground';
import Nav from '../../../components/sections/Nav';
import Footer from '../../../components/sections/Footer';

export const metadata: Metadata = {
  title: 'Terms of Service — Zero by Navapex',
  description:
    'Términos de servicio para el uso de Zero, la plataforma de atención al cliente con IA operada por Navapex LLC.',
  robots: { index: true, follow: true },
};

const EFFECTIVE_DATE = '2026-05-10';

export default async function TermsPage(props: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await props.params;
  const isEs = locale === 'es';
  return (
    <div
      className="relative min-h-screen overflow-x-hidden"
      style={{ background: '#07091a' }}
    >
      <AuroraBackground />
      <Nav />
      <main className="relative z-10 px-6 pt-32 pb-24">
        <article className="legal-article mx-auto max-w-3xl text-[#c4c6dc]">
          {isEs ? <TermsEs /> : <TermsEn />}
        </article>
      </main>
      <Footer />
      <style>{`
        .legal-article h1 {
          font-size: clamp(1.75rem, 4vw, 2.5rem);
          font-weight: 700;
          color: #f4f4fb;
          letter-spacing: -0.02em;
          margin-bottom: 0.5rem;
        }
        .legal-article .meta {
          font-family: var(--font-jetbrains-mono);
          font-size: 0.78rem;
          color: #8487a6;
          text-transform: uppercase;
          letter-spacing: 0.12em;
          margin-bottom: 2.5rem;
        }
        .legal-article h2 {
          font-size: 1.2rem;
          font-weight: 600;
          color: #f4f4fb;
          margin-top: 2.5rem;
          margin-bottom: 0.75rem;
        }
        .legal-article p,
        .legal-article li {
          font-size: 0.95rem;
          line-height: 1.65;
          margin-bottom: 0.85rem;
        }
        .legal-article ul {
          padding-left: 1.25rem;
          margin-bottom: 1rem;
        }
        .legal-article ul li {
          list-style: disc;
          margin-bottom: 0.4rem;
        }
        .legal-article a {
          color: #22d3ff;
          text-decoration: underline;
          text-underline-offset: 2px;
        }
        .legal-article strong {
          color: #f4f4fb;
        }
      `}</style>
    </div>
  );
}

function TermsEs() {
  return (
    <>
      <h1>Términos de Servicio</h1>
      <p className="meta">Vigentes desde {EFFECTIVE_DATE}</p>

      <p>
        Estos Términos rigen el acceso y uso de Zero, plataforma operada por{' '}
        <strong>Navapex LLC</strong> (Umatilla, Florida, EE.UU.). Al crear una
        cuenta o usar el servicio aceptás estos Términos. Si no estás de
        acuerdo, no uses Zero.
      </p>

      <h2>1. Qué es Zero</h2>
      <p>
        Zero es una plataforma SaaS de atención al cliente con IA. Conectás tus
        canales (WhatsApp Business, Instagram, web, Google Calendar, Stripe) y
        Zero responde, agenda, cobra y deriva conversaciones en nombre de tu
        negocio. Las integraciones disponibles cambian con el tiempo.
      </p>

      <h2>2. Cuenta</h2>
      <ul>
        <li>
          Tenés que ser mayor de edad y tener facultades para representar al
          negocio que registra la cuenta.
        </li>
        <li>
          Sos responsable de mantener segura la contraseña y de toda la
          actividad que ocurra desde tu cuenta.
        </li>
        <li>
          Avisanos a <a href="mailto:hola@navapex.com">hola@navapex.com</a> si
          sospechás acceso no autorizado.
        </li>
      </ul>

      <h2>3. Uso aceptable</h2>
      <p>No podés usar Zero para:</p>
      <ul>
        <li>
          Enviar spam, mensajes masivos no solicitados o material engañoso.
        </li>
        <li>
          Violar términos de Meta (WhatsApp), Instagram, Stripe, Google o
          cualquier otro proveedor conectado.
        </li>
        <li>
          Suplantar identidad, acosar, amenazar o promover actividades
          ilegales.
        </li>
        <li>Eludir mecanismos de seguridad o realizar ingeniería inversa.</li>
      </ul>
      <p>
        Podemos suspender la cuenta si detectamos uso abusivo o riesgo
        regulatorio.
      </p>

      <h2>4. Integraciones de terceros</h2>
      <p>
        Cuando conectás un proveedor externo (Google Calendar, Stripe,
        WhatsApp, etc.) aceptás también sus términos. Zero actúa como cliente
        autorizado por vos contra esos proveedores y no es responsable por
        suspensiones, cambios de API o downtime fuera de su control. Los datos
        accedidos vía Google APIs se manejan según nuestra{' '}
        <a href="/privacy">Política de Privacidad</a>, sección 7 (Limited Use).
      </p>

      <h2>5. Pagos y suscripción</h2>
      <ul>
        <li>
          Los planes pagos se facturan según el ciclo seleccionado (mensual o
          anual) a través de Stripe.
        </li>
        <li>
          La cancelación toma efecto al final del ciclo en curso; no hay
          reembolsos por períodos parciales.
        </li>
        <li>Cambios de precios se anuncian con al menos 30 días de aviso.</li>
      </ul>

      <h2>6. Propiedad intelectual</h2>
      <ul>
        <li>Vos retenés la titularidad sobre los datos que cargás en Zero.</li>
        <li>
          Nos otorgás una licencia limitada para procesarlos y mostrarlos solo
          para operar el servicio según pediste.
        </li>
        <li>
          El software, marca y diseño de Zero son propiedad de Navapex LLC.
        </li>
      </ul>

      <h2>7. Disponibilidad y garantías</h2>
      <p>
        Zero se ofrece &ldquo;tal como está&rdquo;. No garantizamos
        disponibilidad ininterrumpida ni que cumpla con expectativas no
        documentadas. En la máxima medida permitida por la ley, Navapex no es
        responsable por daños indirectos, lucro cesante o pérdida de datos. La
        responsabilidad total agregada se limita a lo que pagaste en los 12
        meses anteriores al evento que dio origen al reclamo.
      </p>

      <h2>8. Indemnidad</h2>
      <p>
        Te comprometés a mantener indemne a Navapex frente a reclamos de
        terceros derivados de tu uso del servicio en violación de estos
        Términos o de leyes aplicables.
      </p>

      <h2>9. Terminación</h2>
      <p>
        Podés cancelar tu cuenta cuando quieras. Podemos suspender o terminar
        cuentas que violen estos Términos. Tras la terminación, retenemos datos
        por hasta 90 días según se describe en la Política de Privacidad.
      </p>

      <h2>10. Ley aplicable</h2>
      <p>
        Estos Términos se rigen por las leyes del Estado de Florida, EE.UU. Las
        disputas se someten a tribunales competentes de Lake County, Florida.
      </p>

      <h2>11. Contacto</h2>
      <p>
        Navapex LLC · Umatilla, Florida, EE.UU. · Email:{' '}
        <a href="mailto:hola@navapex.com">hola@navapex.com</a>
      </p>
    </>
  );
}

function TermsEn() {
  return (
    <>
      <h1>Terms of Service</h1>
      <p className="meta">Effective {EFFECTIVE_DATE}</p>

      <p>
        These Terms govern access to and use of Zero, operated by{' '}
        <strong>Navapex LLC</strong> (Umatilla, Florida, USA). By creating an
        account or using the service you accept these Terms. If you do not
        agree, do not use Zero.
      </p>

      <h2>1. What Zero is</h2>
      <p>
        Zero is an AI customer-support SaaS platform. You connect your channels
        (WhatsApp Business, Instagram, web, Google Calendar, Stripe) and Zero
        replies, books, charges and escalates conversations on behalf of your
        business. Available integrations may change over time.
      </p>

      <h2>2. Account</h2>
      <ul>
        <li>
          You must be of legal age and authorized to bind the business that
          registers the account.
        </li>
        <li>
          You are responsible for keeping your password secure and for all
          activity originating from your account.
        </li>
        <li>
          Email <a href="mailto:hola@navapex.com">hola@navapex.com</a> if you
          suspect unauthorized access.
        </li>
      </ul>

      <h2>3. Acceptable use</h2>
      <p>You may not use Zero to:</p>
      <ul>
        <li>Send spam, unsolicited mass messages, or misleading content.</li>
        <li>
          Violate the terms of Meta (WhatsApp), Instagram, Stripe, Google or
          any other connected provider.
        </li>
        <li>
          Impersonate others, harass, threaten, or promote illegal activities.
        </li>
        <li>Circumvent security mechanisms or reverse-engineer the service.</li>
      </ul>
      <p>We may suspend accounts that show abuse or regulatory risk.</p>

      <h2>4. Third-party integrations</h2>
      <p>
        When you connect an external provider (Google Calendar, Stripe,
        WhatsApp, etc.) you also accept that provider&rsquo;s terms. Zero acts
        as a client authorized by you against those providers and is not liable
        for suspensions, API changes or downtime beyond its control. Data
        accessed via Google APIs is handled per our{' '}
        <a href="/privacy">Privacy Policy</a>, section 7 (Limited Use).
      </p>

      <h2>5. Payments and subscription</h2>
      <ul>
        <li>
          Paid plans are billed per the selected cycle (monthly or annual) via
          Stripe.
        </li>
        <li>
          Cancellations take effect at the end of the current cycle; no refunds
          for partial periods.
        </li>
        <li>Price changes are announced at least 30 days in advance.</li>
      </ul>

      <h2>6. Intellectual property</h2>
      <ul>
        <li>You retain ownership of the data you upload to Zero.</li>
        <li>
          You grant us a limited license to process and display it only to
          operate the service as you requested.
        </li>
        <li>
          Zero&rsquo;s software, brand and design are owned by Navapex LLC.
        </li>
      </ul>

      <h2>7. Availability and warranties</h2>
      <p>
        Zero is provided &ldquo;as is&rdquo;. We do not guarantee
        uninterrupted availability or compatibility with undocumented
        expectations. To the maximum extent permitted by law, Navapex is not
        liable for indirect damages, lost profits, or data loss. Aggregate
        liability is capped at the amounts you paid in the 12 months preceding
        the event that gave rise to the claim.
      </p>

      <h2>8. Indemnity</h2>
      <p>
        You agree to hold Navapex harmless against third-party claims arising
        from your use of the service in violation of these Terms or applicable
        law.
      </p>

      <h2>9. Termination</h2>
      <p>
        You may cancel anytime. We may suspend or terminate accounts that
        violate these Terms. Following termination, we retain data for up to 90
        days as described in the Privacy Policy.
      </p>

      <h2>10. Governing law</h2>
      <p>
        These Terms are governed by the laws of the State of Florida, USA.
        Disputes are submitted to competent courts in Lake County, Florida.
      </p>

      <h2>11. Contact</h2>
      <p>
        Navapex LLC · Umatilla, Florida, USA · Email:{' '}
        <a href="mailto:hola@navapex.com">hola@navapex.com</a>
      </p>
    </>
  );
}
