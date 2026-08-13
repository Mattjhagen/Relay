export const metadata = { title: 'SMS Consent — PurePulse IT' }

export default function SmsConsentPage() {
  return (
    <main style={{ fontFamily: 'sans-serif', maxWidth: 640, margin: '0 auto', padding: '48px 24px', color: '#111' }}>
      <div style={{ marginBottom: 32 }}>
        <span style={{ fontSize: 22, fontWeight: 800 }}>
          Pure<span style={{ color: '#7B2FFF' }}>Pulse</span> IT
        </span>
      </div>

      <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 8 }}>SMS Communications Consent</h1>
      <p style={{ color: '#555', marginBottom: 32, lineHeight: 1.6 }}>
        By providing your mobile phone number and opting in, you agree to receive text messages from PurePulse IT.
      </p>

      <section style={{ marginBottom: 28 }}>
        <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 8 }}>What messages you&apos;ll receive</h2>
        <ul style={{ color: '#444', lineHeight: 2, paddingLeft: 20 }}>
          <li>IT support ticket status updates</li>
          <li>Appointment and maintenance reminders</li>
          <li>Portal access notifications</li>
          <li>Service alerts from your IT team</li>
        </ul>
      </section>

      <section style={{ marginBottom: 28 }}>
        <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 8 }}>Message frequency</h2>
        <p style={{ color: '#444', lineHeight: 1.6 }}>
          Message frequency varies based on your service activity. You may receive up to 5 messages per month.
        </p>
      </section>

      <section style={{ marginBottom: 28 }}>
        <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 8 }}>Opt out at any time</h2>
        <p style={{ color: '#444', lineHeight: 1.6 }}>
          Reply <strong>STOP</strong> to any message to unsubscribe. You will receive a one-time confirmation and no further messages will be sent.
          Reply <strong>HELP</strong> for help or contact us at <a href="mailto:matty@purepulse.one" style={{ color: '#7B2FFF' }}>matty@purepulse.one</a>.
        </p>
      </section>

      <section style={{ marginBottom: 28 }}>
        <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 8 }}>Message &amp; data rates</h2>
        <p style={{ color: '#444', lineHeight: 1.6 }}>
          Message and data rates may apply depending on your mobile carrier and plan.
        </p>
      </section>

      <section style={{ marginBottom: 40 }}>
        <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 8 }}>How to opt in</h2>
        <p style={{ color: '#444', lineHeight: 1.6 }}>
          Text <strong>START</strong> to your assigned PurePulse IT number, or provide your phone number to your IT representative during onboarding.
          Consent is not a condition of purchase or service.
        </p>
      </section>

      <div style={{ borderTop: '1px solid #e5e7eb', paddingTop: 24, fontSize: 13, color: '#888' }}>
        <p>
          PurePulse IT &mdash; <a href="https://login.purepulse.one" style={{ color: '#7B2FFF' }}>login.purepulse.one</a>
        </p>
        <p style={{ marginTop: 4 }}>
          <a href="https://login.purepulse.one/privacy" style={{ color: '#7B2FFF', marginRight: 16 }}>Privacy Policy</a>
          <a href="https://login.purepulse.one/terms" style={{ color: '#7B2FFF' }}>Terms of Service</a>
        </p>
      </div>
    </main>
  )
}
