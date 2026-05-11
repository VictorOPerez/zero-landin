import type { Metadata } from 'next';
import AuroraBackground from '../../../components/sections/AuroraBackground';
import Nav from '../../../components/sections/Nav';
import Footer from '../../../components/sections/Footer';

export const metadata: Metadata = {
  title: 'Privacy Policy — Zero by Navapex',
  description:
    'Cómo Zero (Navapex LLC) recopila, usa, almacena y protege los datos de los usuarios, incluyendo los datos accedidos vía Google Calendar API.',
  robots: { index: true, follow: true },
};

const EFFECTIVE_DATE = '2026-05-10';

export default async function PrivacyPage(props: {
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
          {isEs ? <PrivacyEs /> : <PrivacyEn />}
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
        .legal-article h3 {
          font-size: 1rem;
          font-weight: 600;
          color: #e3e4f0;
          margin-top: 1.5rem;
          margin-bottom: 0.5rem;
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
        .legal-article code {
          font-family: var(--font-jetbrains-mono);
          font-size: 0.82rem;
          padding: 0.1rem 0.35rem;
          border-radius: 4px;
          background: rgba(255, 255, 255, 0.06);
          color: #e3e4f0;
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

function PrivacyEs() {
  return (
    <>
      <h1>Política de Privacidad</h1>
      <p className="meta">Vigente desde {EFFECTIVE_DATE}</p>

      <p>
        Zero es un servicio operado por <strong>Navapex LLC</strong>, con
        domicilio en Umatilla, Florida (Estados Unidos). Esta Política describe
        qué datos recopilamos, cómo los usamos y los derechos que tienes sobre
        ellos. Si tienes preguntas, escribinos a{' '}
        <a href="mailto:privacy@navapex.com">privacy@navapex.com</a>.
      </p>

      <h2>1. A quién aplica esta política</h2>
      <p>
        Aplica a (a) clientes que contratan Zero para operar atención al cliente
        en sus propios canales (WhatsApp, Instagram, web, etc.) y (b) usuarios
        finales que interactúan con esos canales y son atendidos por Zero en
        nombre del cliente.
      </p>

      <h2>2. Qué datos recopilamos</h2>
      <h3>2.1 Datos de cuenta (cliente)</h3>
      <ul>
        <li>Nombre, email, contraseña con hash (bcrypt), país, timezone.</li>
        <li>
          Datos del negocio: razón social, horarios, servicios, productos,
          precios.
        </li>
        <li>
          Credenciales de integraciones (WhatsApp Business, Stripe, Google
          Calendar) cifradas en reposo con AES-256-GCM.
        </li>
      </ul>

      <h3>2.2 Datos de conversación (usuarios finales)</h3>
      <ul>
        <li>
          Número de teléfono (o identificador del canal), nombre informado,
          contenido de los mensajes intercambiados con el bot.
        </li>
        <li>
          Cuando corresponde: imágenes y notas de voz enviadas al bot — se
          transcriben a texto y se descartan los binarios originales.
        </li>
        <li>Reservas, pedidos y pagos generados durante la conversación.</li>
      </ul>

      <h3>2.3 Datos accedidos vía Google APIs</h3>
      <p>
        Cuando el cliente conecta su Google Calendar (scope{' '}
        <code>https://www.googleapis.com/auth/calendar</code>), Zero accede a
        los siguientes datos del calendario principal del usuario que autoriza:
      </p>
      <ul>
        <li>
          Eventos existentes (título, fechas, hora, asistentes) — solo para
          detectar conflictos y NO ofrecer al cliente final horarios ya
          ocupados. <strong>Los títulos de eventos externos al bot nunca se
          exponen al usuario final ni a los modelos de lenguaje</strong>; se
          presentan como &ldquo;Ocupado&rdquo;.
        </li>
        <li>
          Zona horaria del calendario principal — para que el bot interprete y
          comunique horarios en la zona del negocio.
        </li>
        <li>
          Email del titular y openid — para asociar la conexión al cliente
          correcto.
        </li>
      </ul>
      <p>
        Zero <strong>crea, modifica y elimina</strong> eventos que el propio
        bot agenda en nombre del cliente (reservas confirmadas en
        conversación). Zero <strong>nunca modifica ni elimina</strong> eventos
        externos creados por el titular o por terceros.
      </p>

      <h2>3. Cómo usamos los datos</h2>
      <ul>
        <li>
          <strong>Operar el servicio</strong>: responder en nombre del cliente,
          agendar reservas, generar enlaces de pago, mantener contexto
          conversacional.
        </li>
        <li>
          <strong>Mejorar la calidad</strong>: revisar conversaciones marcadas
          por el cliente para corregir errores del bot. No usamos contenido de
          conversaciones para entrenar modelos de terceros.
        </li>
        <li>
          <strong>Cumplir obligaciones legales</strong> y proteger contra fraude
          o abuso.
        </li>
      </ul>
      <p>
        <strong>
          No vendemos datos personales. No los compartimos con anunciantes. No
          los usamos para publicidad dirigida.
        </strong>
      </p>

      <h2>4. Subprocesadores</h2>
      <p>Zero depende de proveedores que actúan como subprocesadores:</p>
      <ul>
        <li>
          <strong>Railway, Neon (Postgres)</strong> — hosting y base de datos.
        </li>
        <li>
          <strong>Anthropic Claude, OpenAI, Google Gemini</strong> — modelos de
          lenguaje usados para generar respuestas. Solo recibe el contenido de
          la conversación necesario para responder; los tokens OAuth y los
          eventos externos del calendario <strong>no</strong> se envían a estos
          proveedores.
        </li>
        <li>
          <strong>Meta (WhatsApp Cloud API), Stripe, Google Calendar</strong> —
          según las integraciones que active cada cliente.
        </li>
      </ul>

      <h2>5. Retención y borrado</h2>
      <ul>
        <li>
          Conversaciones e historial: se conservan mientras el cliente mantiene
          la cuenta activa, y hasta 90 días después de la baja para auditoría.
        </li>
        <li>
          Tokens de Google OAuth: se borran inmediatamente al apretar
          &ldquo;Desconectar&rdquo;, y Zero revoca el grant contra Google en el
          mismo acto.
        </li>
        <li>
          Eventos de calendario en cache local: se eliminan al desconectar la
          integración.
        </li>
      </ul>
      <p>
        Podés solicitar la eliminación total de tus datos escribiéndonos a{' '}
        <a href="mailto:privacy@navapex.com">privacy@navapex.com</a>.
      </p>

      <h2>6. Seguridad</h2>
      <ul>
        <li>TLS 1.2+ en tránsito.</li>
        <li>Cifrado AES-256-GCM en reposo para credenciales y tokens.</li>
        <li>Acceso a base de datos limitado por VPC e IAM.</li>
        <li>Auditoría de accesos y logs estructurados.</li>
      </ul>

      <h2>7. Datos de Google — Limited Use</h2>
      <p>
        El uso por Zero de la información recibida desde Google APIs cumple con
        la{' '}
        <a
          href="https://developers.google.com/terms/api-services-user-data-policy"
          target="_blank"
          rel="noopener noreferrer"
        >
          Google API Services User Data Policy
        </a>
        , incluyendo los requisitos de Limited Use. Específicamente:
      </p>
      <ul>
        <li>
          Solo usamos los datos para proveer y mejorar funcionalidades visibles
          al usuario que autoriza.
        </li>
        <li>No transferimos datos de Google a terceros con fines publicitarios.</li>
        <li>No usamos datos de Google para entrenar modelos de IA.</li>
        <li>
          Ningún humano del equipo lee los datos de Google del cliente, excepto
          cuando (a) el cliente nos lo pida explícitamente para soporte, (b) por
          razones de seguridad, o (c) por obligación legal.
        </li>
      </ul>

      <h2>8. Tus derechos</h2>
      <p>
        Según tu jurisdicción (GDPR, CCPA, LGPD), tenés derecho a acceder,
        rectificar, exportar o solicitar la eliminación de tus datos. Escribinos
        a <a href="mailto:privacy@navapex.com">privacy@navapex.com</a>.
      </p>

      <h2>9. Cambios a esta política</h2>
      <p>
        Si hacemos cambios sustantivos te avisaremos por email a la dirección
        registrada con al menos 15 días de anticipación.
      </p>

      <h2>10. Contacto</h2>
      <p>
        Navapex LLC · Umatilla, Florida, EE.UU. · Email:{' '}
        <a href="mailto:privacy@navapex.com">privacy@navapex.com</a>
      </p>
    </>
  );
}

function PrivacyEn() {
  return (
    <>
      <h1>Privacy Policy</h1>
      <p className="meta">Effective {EFFECTIVE_DATE}</p>

      <p>
        Zero is operated by <strong>Navapex LLC</strong>, based in Umatilla,
        Florida, United States. This Policy describes what data we collect, how
        we use it, and your rights. Questions? Email{' '}
        <a href="mailto:privacy@navapex.com">privacy@navapex.com</a>.
      </p>

      <h2>1. Who this applies to</h2>
      <p>
        This applies to (a) customers who use Zero to operate customer support
        on their own channels (WhatsApp, Instagram, web, etc.) and (b) end users
        who interact with those channels and are served by Zero on the
        customer&rsquo;s behalf.
      </p>

      <h2>2. What we collect</h2>
      <h3>2.1 Customer account data</h3>
      <ul>
        <li>Name, email, hashed password (bcrypt), country, timezone.</li>
        <li>Business data: legal name, hours, services, products, prices.</li>
        <li>
          Integration credentials (WhatsApp Business, Stripe, Google Calendar)
          encrypted at rest with AES-256-GCM.
        </li>
      </ul>

      <h3>2.2 Conversation data (end users)</h3>
      <ul>
        <li>
          Phone number (or channel identifier), provided name, content of
          messages exchanged with the bot.
        </li>
        <li>
          When applicable: images and voice notes sent to the bot — transcribed
          to text; original binaries are discarded.
        </li>
        <li>Bookings, orders and payments generated during the conversation.</li>
      </ul>

      <h3>2.3 Data accessed via Google APIs</h3>
      <p>
        When the customer connects their Google Calendar (scope{' '}
        <code>https://www.googleapis.com/auth/calendar</code>), Zero accesses
        the following from the authorizing user&rsquo;s primary calendar:
      </p>
      <ul>
        <li>
          Existing events (title, dates, time, attendees) — used only to detect
          conflicts and avoid offering busy slots to end users.{' '}
          <strong>
            Titles of events not created by the bot are never shown to end users
            nor sent to language models
          </strong>{' '}
          — they are presented as &ldquo;Busy&rdquo;.
        </li>
        <li>
          Primary calendar timezone — so the bot interprets and communicates
          times in the business&rsquo;s zone.
        </li>
        <li>Authorizing account email and openid — to bind the connection.</li>
      </ul>
      <p>
        Zero <strong>creates, updates and deletes</strong> events the bot books
        on the customer&rsquo;s behalf (reservations confirmed in conversation).
        Zero <strong>never updates or deletes</strong> events created by the
        authorizing user or third parties.
      </p>

      <h2>3. How we use data</h2>
      <ul>
        <li>
          <strong>Operate the service</strong>: reply on the customer&rsquo;s
          behalf, book reservations, generate payment links, maintain
          conversational context.
        </li>
        <li>
          <strong>Improve quality</strong>: review conversations flagged by the
          customer to fix bot errors. We do <strong>not</strong> use
          conversation content to train third-party models.
        </li>
        <li>
          <strong>Legal compliance</strong> and protection against fraud or
          abuse.
        </li>
      </ul>
      <p>
        <strong>
          We do not sell personal data. We do not share it with advertisers. We
          do not use it for targeted advertising.
        </strong>
      </p>

      <h2>4. Subprocessors</h2>
      <ul>
        <li>
          <strong>Railway, Neon (Postgres)</strong> — hosting and database.
        </li>
        <li>
          <strong>Anthropic Claude, OpenAI, Google Gemini</strong> — LLMs used
          to generate replies. They receive only the conversation content
          required to respond; OAuth tokens and external calendar events are{' '}
          <strong>not</strong> sent to these providers.
        </li>
        <li>
          <strong>Meta (WhatsApp Cloud API), Stripe, Google Calendar</strong> —
          depending on the integrations each customer enables.
        </li>
      </ul>

      <h2>5. Retention and deletion</h2>
      <ul>
        <li>
          Conversations and history: retained while the customer&rsquo;s account
          is active, and up to 90 days after termination for audit purposes.
        </li>
        <li>
          Google OAuth tokens: deleted immediately when the user clicks
          &ldquo;Disconnect&rdquo;; Zero also revokes the grant against Google
          at the same time.
        </li>
        <li>
          Locally cached calendar events: deleted when the integration is
          disconnected.
        </li>
      </ul>
      <p>
        You may request full deletion by emailing{' '}
        <a href="mailto:privacy@navapex.com">privacy@navapex.com</a>.
      </p>

      <h2>6. Security</h2>
      <ul>
        <li>TLS 1.2+ in transit.</li>
        <li>AES-256-GCM at rest for credentials and tokens.</li>
        <li>Database access locked down by VPC and IAM.</li>
        <li>Access auditing and structured logs.</li>
      </ul>

      <h2>7. Google User Data — Limited Use</h2>
      <p>
        Zero&rsquo;s use of information received from Google APIs adheres to the{' '}
        <a
          href="https://developers.google.com/terms/api-services-user-data-policy"
          target="_blank"
          rel="noopener noreferrer"
        >
          Google API Services User Data Policy
        </a>
        , including the Limited Use requirements. Specifically:
      </p>
      <ul>
        <li>
          We use the data only to provide and improve user-facing features for
          the authorizing user.
        </li>
        <li>
          We do not transfer Google data to third parties for advertising.
        </li>
        <li>We do not use Google data to train AI models.</li>
        <li>
          No human at Navapex reads customer Google data except (a) at the
          customer&rsquo;s explicit request for support, (b) for security
          reasons, or (c) when legally required.
        </li>
      </ul>

      <h2>8. Your rights</h2>
      <p>
        Depending on your jurisdiction (GDPR, CCPA, LGPD), you have the right to
        access, correct, export or delete your data. Email{' '}
        <a href="mailto:privacy@navapex.com">privacy@navapex.com</a>.
      </p>

      <h2>9. Changes</h2>
      <p>
        We&rsquo;ll email registered customers at least 15 days before
        substantive changes.
      </p>

      <h2>10. Contact</h2>
      <p>
        Navapex LLC · Umatilla, Florida, USA · Email:{' '}
        <a href="mailto:privacy@navapex.com">privacy@navapex.com</a>
      </p>
    </>
  );
}
