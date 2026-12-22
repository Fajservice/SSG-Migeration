const EMAIL_ENDPOINT = 'https://formsubmit.co/ajax/info@fajservices.ae';

export async function submitEmail(payload) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20000);
  try {
    const response = await fetch(EMAIL_ENDPOINT, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: payload,
      signal: controller.signal,
    });
    const result = await response.json();
    if (!response.ok || (result?.success !== true && result?.success !== 'true')) {
      throw new Error(result?.message || 'FormSubmit did not accept the request.');
    }
  } finally {
    clearTimeout(timeout);
  }
}

export function openWhatsApp(url) {
  // Opening a blank tab first lets us clear opener while retaining a handle.
  // noopener on window.open itself returns null even when the tab opened.
  let tab;
  try {
    tab = window.open('about:blank', '_blank');
    if (tab) {
      tab.opener = null;
      tab.location.replace(url);
      return;
    }
  } catch {
    tab?.close();
  }
  window.location.assign(url);
}
