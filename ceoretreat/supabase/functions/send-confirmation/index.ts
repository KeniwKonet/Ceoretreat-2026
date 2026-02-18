// ============================================================
// Supabase Edge Function: send-confirmation
// ============================================================
// Sends a branded HTML confirmation email via Resend when
// a new registration is submitted.
//
// Deploy with:
//   supabase functions deploy send-confirmation
//
// Required environment variable (set in Supabase dashboard):
//   RESEND_API_KEY  — your Resend API key (starts with re_...)
//
// Optional:
//   FROM_EMAIL      — defaults to onboarding@resend.dev for testing
//                     use your verified domain email in production
//                     e.g. noreply@redanonline.org
// ============================================================

import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req: Request) => {
  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: CORS })
  }

  try {
    const body = await req.json()
    const { to, participantName, companyName, registrationId, fee } = body

    if (!to || !participantName || !registrationId) {
      return new Response(
        JSON.stringify({ error: 'Missing required fields: to, participantName, registrationId' }),
        { status: 400, headers: { ...CORS, 'Content-Type': 'application/json' } }
      )
    }

    const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY')
    if (!RESEND_API_KEY) {
      console.error('RESEND_API_KEY not set')
      return new Response(
        JSON.stringify({ error: 'Email service not configured' }),
        { status: 500, headers: { ...CORS, 'Content-Type': 'application/json' } }
      )
    }

    const FROM_EMAIL = Deno.env.get('FROM_EMAIL') || 'REDAN CEO Retreat 2026 <onboarding@resend.dev>'
    const firstName  = participantName.split(' ')[0] || participantName
    const feeFormatted = `$${Number(fee || 1500).toLocaleString()}`

    const htmlBody = `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>REDAN CEO Retreat 2026 — Registration Confirmed</title>
</head>
<body style="margin:0;padding:0;background:#f4f1eb;font-family:Georgia,serif">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f1eb;padding:40px 20px">
<tr><td align="center">
<table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%">

  <!-- Header -->
  <tr>
    <td style="background:#05080f;padding:36px 40px 28px;border-top:4px solid #d4af37">
      <p style="margin:0 0 4px;font-size:10px;letter-spacing:0.3em;text-transform:uppercase;color:#b8860b">
        Real Estate Developers Association of Nigeria
      </p>
      <h1 style="margin:0;font-size:30px;font-weight:700;color:#d4af37;font-family:Georgia,serif">
        CEO Retreat 2026
      </h1>
      <p style="margin:6px 0 0;font-size:13px;color:rgba(255,255,255,0.35)">
        March 25–27 &nbsp;·&nbsp; Marriott Hotel, Nairobi, Kenya
      </p>
    </td>
  </tr>

  <!-- Greeting -->
  <tr>
    <td style="background:#0a0e1a;padding:36px 40px 0">
      <p style="margin:0 0 14px;font-size:17px;color:rgba(255,255,255,0.85)">
        Dear ${firstName},
      </p>
      <p style="margin:0;font-size:14px;color:rgba(255,255,255,0.55);line-height:1.8">
        Thank you for registering for the <strong style="color:#d4af37">REDAN CEO Retreat 2026</strong>.
        Your registration has been received and is currently <strong style="color:#fbbf24">pending payment</strong>.
        Your seat will be confirmed once payment is verified by our coordinators.
      </p>
    </td>
  </tr>

  <!-- Registration ID block -->
  <tr>
    <td style="background:#0a0e1a;padding:28px 40px">
      <table width="100%" cellpadding="0" cellspacing="0"
        style="background:rgba(212,175,55,0.06);border:1px solid rgba(212,175,55,0.25);border-top:3px solid #d4af37">
        <tr>
          <td style="padding:24px 28px">
            <p style="margin:0 0 6px;font-size:10px;letter-spacing:0.25em;text-transform:uppercase;color:rgba(255,255,255,0.3)">
              Your Registration ID
            </p>
            <p style="margin:0;font-family:'Courier New',monospace;font-size:34px;font-weight:700;
                      color:#d4af37;letter-spacing:0.1em">
              ${registrationId}
            </p>
            <p style="margin:8px 0 0;font-size:12px;color:rgba(255,255,255,0.3)">
              Quote this ID in all payment communications
            </p>
          </td>
        </tr>
      </table>
    </td>
  </tr>

  <!-- Details table -->
  <tr>
    <td style="background:#0a0e1a;padding:0 40px 28px">
      <table width="100%" cellpadding="0" cellspacing="0">
        <tr>
          <td style="padding:11px 0;border-bottom:1px solid rgba(255,255,255,0.06);
                     font-size:12px;color:rgba(255,255,255,0.3);width:42%">Participant</td>
          <td style="padding:11px 0;border-bottom:1px solid rgba(255,255,255,0.06);
                     font-size:13px;color:rgba(255,255,255,0.82)">${participantName}</td>
        </tr>
        <tr>
          <td style="padding:11px 0;border-bottom:1px solid rgba(255,255,255,0.06);
                     font-size:12px;color:rgba(255,255,255,0.3)">Company</td>
          <td style="padding:11px 0;border-bottom:1px solid rgba(255,255,255,0.06);
                     font-size:13px;color:rgba(255,255,255,0.82)">${companyName || '—'}</td>
        </tr>
        <tr>
          <td style="padding:11px 0;border-bottom:1px solid rgba(255,255,255,0.06);
                     font-size:12px;color:rgba(255,255,255,0.3)">Registration Fee</td>
          <td style="padding:11px 0;border-bottom:1px solid rgba(255,255,255,0.06);
                     font-size:14px;font-weight:700;color:#d4af37">${feeFormatted} USD</td>
        </tr>
        <tr>
          <td style="padding:11px 0;font-size:12px;color:rgba(255,255,255,0.3)">Payment Status</td>
          <td style="padding:11px 0;font-size:13px;color:#fbbf24;font-weight:600">Pending Payment</td>
        </tr>
      </table>
    </td>
  </tr>

  <!-- Warning / next step -->
  <tr>
    <td style="background:#0a0e1a;padding:0 40px 28px">
      <table width="100%" cellpadding="0" cellspacing="0"
        style="background:rgba(245,158,11,0.06);border-left:3px solid rgba(245,158,11,0.5)">
        <tr>
          <td style="padding:16px 20px">
            <p style="margin:0 0 6px;font-size:13px;font-weight:700;color:#fbbf24">
              &#9888; Next Step: Complete Your Payment
            </p>
            <p style="margin:0;font-size:13px;color:rgba(251,191,36,0.65);line-height:1.75">
              Contact one of our coordinators on WhatsApp with your
              Registration ID <strong style="color:#fbbf24">${registrationId}</strong>
              to arrange payment and confirm your seat.
            </p>
          </td>
        </tr>
      </table>
    </td>
  </tr>

  <!-- WhatsApp contacts -->
  <tr>
    <td style="background:#0a0e1a;padding:0 40px 36px">
      <p style="margin:0 0 14px;font-size:12px;color:rgba(255,255,255,0.4);
                letter-spacing:0.15em;text-transform:uppercase">
        Contact Coordinators on WhatsApp
      </p>
      <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:10px">
        <tr>
          <td style="background:#25D366;padding:16px 22px">
            <p style="margin:0;font-size:14px;font-weight:700;color:#fff">Dr. Roland Igbinoba</p>
            <p style="margin:4px 0 0;font-size:13px;color:rgba(255,255,255,0.75)">
              <a href="https://wa.me/2348055559244?text=Hello%20Dr.%20Roland%2C%20my%20Registration%20ID%20is%20${registrationId}"
                 style="color:#fff;text-decoration:none">+234 805 555 9244 — Tap to WhatsApp</a>
            </p>
          </td>
        </tr>
      </table>
      <table width="100%" cellpadding="0" cellspacing="0">
        <tr>
          <td style="background:#075E54;padding:16px 22px">
            <p style="margin:0;font-size:14px;font-weight:700;color:#fff">Dr. Kunle Aderemi</p>
            <p style="margin:4px 0 0;font-size:13px;color:rgba(255,255,255,0.75)">
              <a href="https://wa.me/2349031216666?text=Hello%20Dr.%20Kunle%2C%20my%20Registration%20ID%20is%20${registrationId}"
                 style="color:#fff;text-decoration:none">+234 903 121 6666 — Tap to WhatsApp</a>
            </p>
          </td>
        </tr>
      </table>
    </td>
  </tr>

  <!-- Footer -->
  <tr>
    <td style="background:#05080f;padding:24px 40px;border-top:1px solid rgba(255,255,255,0.07)">
      <p style="margin:0;font-size:11px;color:rgba(255,255,255,0.2);line-height:1.9">
        <strong style="color:rgba(184,134,11,0.6)">REDAN CEO Retreat 2026</strong><br>
        March 25–27, 2026 &nbsp;&middot;&nbsp; Marriott Hotel, Nairobi, Kenya<br>
        Organised by REDAN &times; Pison Housing Company<br>
        <a href="https://ceoretreat.redanonline.org"
           style="color:rgba(184,134,11,0.5);text-decoration:none">
          ceoretreat.redanonline.org
        </a>
      </p>
    </td>
  </tr>

</table>
</td></tr>
</table>
</body>
</html>`

    const plainText = [
      'REDAN CEO Retreat 2026 — Registration Received',
      '================================================',
      '',
      `Dear ${firstName},`,
      '',
      'Your registration has been received. Details:',
      '',
      `Registration ID : ${registrationId}`,
      `Participant     : ${participantName}`,
      `Company         : ${companyName || '—'}`,
      `Fee             : ${feeFormatted} USD`,
      `Status          : Pending Payment`,
      '',
      'NEXT STEP: Contact a coordinator on WhatsApp with your Registration ID:',
      '',
      `Dr. Roland Igbinoba  +234 805 555 9244`,
      `Dr. Kunle Aderemi    +234 903 121 6666`,
      '',
      '---',
      'REDAN CEO Retreat 2026',
      'March 25–27, 2026 · Marriott Hotel, Nairobi, Kenya',
      'ceoretreat.redanonline.org',
    ].join('\n')

    // Send via Resend
    const resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from:     FROM_EMAIL,
        to:       [to],
        subject:  `[REDAN CEO Retreat 2026] Registration Received — ${registrationId}`,
        html:     htmlBody,
        text:     plainText,
      }),
    })

    const resendData = await resendRes.json()

    if (!resendRes.ok) {
      console.error('Resend error:', JSON.stringify(resendData))
      return new Response(
        JSON.stringify({ success: false, error: resendData.message }),
        { status: 502, headers: { ...CORS, 'Content-Type': 'application/json' } }
      )
    }

    return new Response(
      JSON.stringify({ success: true, emailId: resendData.id }),
      { headers: { ...CORS, 'Content-Type': 'application/json' } }
    )

  } catch (err) {
    console.error('Edge function error:', err)
    return new Response(
      JSON.stringify({ success: false, error: String(err) }),
      { status: 500, headers: { ...CORS, 'Content-Type': 'application/json' } }
    )
  }
})
