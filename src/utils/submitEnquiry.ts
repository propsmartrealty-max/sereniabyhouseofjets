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

const FORMSUBMIT_ENDPOINT = 'https://formsubmit.co/ajax/propsmartrealty@gmail.com';

/** Validates and submits an enquiry lead directly to propsmartrealty@gmail.com via FormSubmit. */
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
    const response = await fetch(FORMSUBMIT_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        name: trimmedName,
        phone: payload.phone.trim(),
        email: payload.email.trim() || 'Not provided',
        interest: payload.interest || 'General Enquiry',
        source: payload.source,
        _subject: `New Serenia Enquiry: ${trimmedName} (${payload.interest || 'General'})`,
        _template: 'table',
        _captcha: 'false',
      }),
    });

    const data = (await response.json().catch(() => null)) as
      | { success?: string | boolean; message?: string }
      | null;

    const succeeded = data?.success === true || data?.success === 'true';
    if (!response.ok || !succeeded) {
      return {
        ok: false,
        error:
          data?.message ||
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
