export interface EnquirySubmission {
  name: string;
  phone: string;
  email: string;
  interest: string;
  honeypot: string;
  source: string;
}

export interface EnquiryResult {
  ok: boolean;
  ignored?: boolean;
  error?: string;
}

/** Validates and submits an enquiry lead to the Cloudflare Pages /api/enquiry endpoint. */
export async function submitEnquiry(payload: EnquirySubmission): Promise<EnquiryResult> {
  if (payload.honeypot) {
    return { ok: true, ignored: true };
  }

  const trimmedName = payload.name.trim();
  const cleanedPhone = payload.phone.replace(/[\s\-()+]/g, '');
  if (trimmedName.length < 2 || cleanedPhone.length < 10) {
    return {
      ok: false,
      error: 'Please enter your name and a valid 10-digit phone number.',
    };
  }

  try {
    const response = await fetch('/api/enquiry', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: trimmedName,
        phone: payload.phone.trim(),
        email: payload.email.trim(),
        interest: payload.interest,
        source: payload.source,
        honeypot: payload.honeypot,
      }),
    });

    const data = (await response.json().catch(() => null)) as
      | { ok?: boolean; error?: string }
      | null;

    if (!response.ok || !data?.ok) {
      return {
        ok: false,
        error:
          data?.error ||
          'Unable to submit right now. Please reach us directly on WhatsApp or phone.',
      };
    }

    return { ok: true };
  } catch {
    return {
      ok: false,
      error: 'Network error while sending your enquiry. Please try WhatsApp or call us directly.',
    };
  }
}
