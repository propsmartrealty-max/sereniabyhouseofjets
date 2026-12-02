interface Env {
  RESEND_API_KEY?: string;
  RESEND_FROM_EMAIL?: string;
  LEAD_TO_EMAIL?: string;
}

interface EnquiryPayload {
  name?: string;
  phone?: string;
  email?: string;
  interest?: string;
  source?: string;
  honeypot?: string;
}

const DEFAULT_RECIPIENT = 'propsmartrealty@gmail.com';

function jsonResponse(body: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

function sanitizeField(value: unknown, maxLength = 200): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

export const onRequestPost: PagesFunction<Env> = async (context) => {
  let payload: EnquiryPayload;
  try {
    payload = (await context.request.json()) as EnquiryPayload;
  } catch {
    return jsonResponse({ ok: false, error: 'Invalid JSON payload' }, 400);
  }

  // Silently accept honeypot submissions to avoid tipping off bots
  if (sanitizeField(payload.honeypot)) {
    return jsonResponse({ ok: true });
  }

  const name = sanitizeField(payload.name, 80);
  const phone = sanitizeField(payload.phone, 30);
  const email = sanitizeField(payload.email, 120);
  const interest = sanitizeField(payload.interest, 120) || 'General Enquiry';
  const source = sanitizeField(payload.source, 80) || 'Website Enquiry Form';

  const cleanedPhone = phone.replace(/[\s\-()+]/g, '');
  if (name.length < 2 || cleanedPhone.length < 10) {
    return jsonResponse(
      { ok: false, error: 'Please provide a valid name and 10-digit phone number.' },
      400
    );
  }

  const recipient = context.env.LEAD_TO_EMAIL || DEFAULT_RECIPIENT;
  const subject = `New Serenia Enquiry: ${name} (${interest})`;

  // 1. Primary path if Resend API key is configured in Cloudflare Pages env
  if (context.env.RESEND_API_KEY) {
    const fromEmail =
      context.env.RESEND_FROM_EMAIL || 'Serenia Enquiries <onboarding@resend.dev>';
    const textBody = [
      'New Lead from Serenia by House of Jets',
      '---------------------------------------',
      `Name:     ${name}`,
      `Phone:    ${phone}`,
      `Email:    ${email || 'Not provided'}`,
      `Interest: ${interest}`,
      `Source:   ${source}`,
    ].join('\n');

    const resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${context.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [recipient],
        reply_to: email || undefined,
        subject,
        text: textBody,
      }),
    });

    if (!resendRes.ok) {
      return jsonResponse({ ok: false, error: 'Failed to deliver enquiry email.' }, 502);
    }

    return jsonResponse({ ok: true });
  }

  // 2. Zero-config relay via FormSubmit to propsmartrealty@gmail.com
  const origin =
    context.request.headers.get('origin') || 'https://sereniabyhouseofjets.in';
  const referer =
    context.request.headers.get('referer') || 'https://sereniabyhouseofjets.in/';

  const formSubmitRes = await fetch(
    `https://formsubmit.co/ajax/${encodeURIComponent(recipient)}`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Origin: origin,
        Referer: referer,
      },
      body: JSON.stringify({
        name,
        phone,
        email: email || 'Not provided',
        interest,
        source,
        _subject: subject,
        _template: 'table',
        _captcha: 'false',
      }),
    }
  );

  if (!formSubmitRes.ok) {
    return jsonResponse({ ok: false, error: 'Failed to deliver enquiry email.' }, 502);
  }

  return jsonResponse({ ok: true });
};
