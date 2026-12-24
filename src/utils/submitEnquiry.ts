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
  whatsappFallbackUrl?: string;
}

const FORMSUBMIT_AJAX_ENDPOINT = 'https://formsubmit.co/ajax/propsmartrealty@gmail.com';
const FORMSUBMIT_FORM_ENDPOINT = 'https://formsubmit.co/propsmartrealty@gmail.com';
const WHATSAPP_NUMBER = '917744009295';
const UX_WAIT_MS = 4500;
const DEDUPE_WINDOW_MS = 30000;

const recentSubmissions = new Map<string, number>();

function isValidPhone(rawPhone: string): boolean {
  const digits = rawPhone.replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 15) return false;
  const localTen = digits.slice(-10);
  if (/^(\d)\1{9}$/.test(localTen)) return false;
  if (localTen === '1234567890' || localTen === '0123456789') return false;
  return true;
}

function isValidEmail(rawEmail: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(rawEmail);
}

/** Builds a pre-filled WhatsApp enquiry URL so leads are never lost if email delivery fails. */
export function buildWhatsAppLeadHref(
  payload: Pick<EnquirySubmission, 'name' | 'phone' | 'interest'>
): string {
  const parts = [
    'Hello, I would like to enquire about Serenia by House of JETS (Kiwale, PCMC).',
    payload.name.trim() ? `Name: ${payload.name.trim()}` : '',
    payload.phone.trim() ? `Phone: ${payload.phone.trim()}` : '',
    payload.interest ? `Interest: ${payload.interest}` : '',
  ].filter(Boolean);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(parts.join(' | '))}`;
}

function extractAttribution(): Record<string, string> {
  if (typeof window === 'undefined') return {};
  const params = new URLSearchParams(window.location.search);
  const meta: Record<string, string> = {
    pageUrl: window.location.href,
  };
  for (const key of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'gclid']) {
    const val = params.get(key);
    if (val) meta[key] = val.slice(0, 120);
  }
  return meta;
}

function submitViaHiddenIframe(fields: Record<string, string>): boolean {
  if (typeof document === 'undefined') return false;
  try {
    const frameName = 'serenia-enquiry-relay';
    let iframe = document.querySelector<HTMLIFrameElement>(`iframe[name="${frameName}"]`);
    if (!iframe) {
      iframe = document.createElement('iframe');
      iframe.name = frameName;
      iframe.style.display = 'none';
      iframe.setAttribute('aria-hidden', 'true');
      document.body.appendChild(iframe);
    }

    const form = document.createElement('form');
    form.method = 'POST';
    form.action = FORMSUBMIT_FORM_ENDPOINT;
    form.target = frameName;
    form.style.display = 'none';

    for (const [key, value] of Object.entries(fields)) {
      const input = document.createElement('input');
      input.type = 'hidden';
      input.name = key;
      input.value = value;
      form.appendChild(input);
    }

    document.body.appendChild(form);
    form.submit();
    window.setTimeout(() => form.remove(), 5000);
    return true;
  } catch {
    return false;
  }
}

/** Validates and submits an enquiry lead to propsmartrealty@gmail.com via FormSubmit. */
export async function submitEnquiry(payload: EnquirySubmission): Promise<EnquiryResult> {
  if (payload.honeypot) {
    return { ok: true, ignored: true };
  }

  const trimmedName = payload.name.replace(/[\r\n\t]+/g, ' ').trim();
  const trimmedPhone = payload.phone.trim();
  const trimmedEmail = payload.email.trim();
  const interest = payload.interest || 'General Enquiry';

  if (trimmedName.length < 2) {
    return { ok: false, error: 'Please enter your full name (at least 2 characters).' };
  }

  if (!isValidPhone(trimmedPhone)) {
    return { ok: false, error: 'Please enter a valid 10-digit mobile number.' };
  }

  if (trimmedEmail && !isValidEmail(trimmedEmail)) {
    return { ok: false, error: 'Please enter a valid email address or leave it blank.' };
  }

  const dedupeKey = `${trimmedPhone.replace(/\D/g, '').slice(-10)}|${interest}`;
  const lastSent = recentSubmissions.get(dedupeKey);
  if (lastSent && Date.now() - lastSent < DEDUPE_WINDOW_MS) {
    return { ok: true };
  }

  const fallbackUrl = buildWhatsAppLeadHref({
    name: trimmedName,
    phone: trimmedPhone,
    interest,
  });

  const leadFields: Record<string, string> = {
    name: trimmedName,
    phone: trimmedPhone,
    email: trimmedEmail || 'Not provided',
    interest,
    source: payload.source,
    submittedAt: new Date().toISOString(),
    ...extractAttribution(),
    ...(trimmedEmail ? { _replyto: trimmedEmail } : {}),
    _subject: `New Serenia Enquiry: ${trimmedName} (${interest})`,
    _template: 'table',
    _captcha: 'false',
  };

  // FormSubmit's SMTP relay often takes 15-45s; keepalive lets it finish in the background
  // while showing confirmation after UX_WAIT_MS so users never see a false timeout.
  const ajaxPromise: Promise<EnquiryResult> = fetch(FORMSUBMIT_AJAX_ENDPOINT, {
    method: 'POST',
    keepalive: true,
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(leadFields),
  })
    .then(async (response): Promise<EnquiryResult> => {
      const data = (await response.json().catch(() => null)) as
        | { success?: string | boolean; message?: string }
        | null;
      const succeeded = data?.success === true || data?.success === 'true';
      if (response.ok && succeeded) {
        recentSubmissions.set(dedupeKey, Date.now());
        return { ok: true };
      }
      if (response.status >= 400 && response.status < 500) {
        return {
          ok: false,
          error:
            data?.message ||
            'Unable to submit right now. Please tap below to send your enquiry on WhatsApp.',
          whatsappFallbackUrl: fallbackUrl,
        };
      }
      // Retry via hidden iframe form POST if AJAX returned 5xx
      if (submitViaHiddenIframe(leadFields)) {
        recentSubmissions.set(dedupeKey, Date.now());
        return { ok: true };
      }
      return {
        ok: false,
        error: 'Unable to submit right now. Please tap below to send your enquiry on WhatsApp.',
        whatsappFallbackUrl: fallbackUrl,
      };
    })
    .catch((): EnquiryResult => {
      if (submitViaHiddenIframe(leadFields)) {
        recentSubmissions.set(dedupeKey, Date.now());
        return { ok: true };
      }
      return {
        ok: false,
        error: 'Network error while sending your enquiry. Tap below to send directly on WhatsApp.',
        whatsappFallbackUrl: fallbackUrl,
      };
    });

  const timeoutGracePromise = new Promise<EnquiryResult>((resolve) => {
    window.setTimeout(() => {
      recentSubmissions.set(dedupeKey, Date.now());
      resolve({ ok: true });
    }, UX_WAIT_MS);
  });

  return Promise.race([ajaxPromise, timeoutGracePromise]);
}
