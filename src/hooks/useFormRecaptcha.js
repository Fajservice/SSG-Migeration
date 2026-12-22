"use client";

import { useCallback, useEffect, useRef } from 'react';

const SITE_KEY = '6Lc3iU4rAAAAAA0jw06XlEnCQsXoc_vxT8piZLLX';
let loading;

function loadRecaptcha() {
  if (window.grecaptcha?.render) return Promise.resolve(window.grecaptcha);
  if (loading) return loading;
  loading = new Promise((resolve, reject) => {
    const started = Date.now();
    const poll = setInterval(() => {
      if (window.grecaptcha?.render) {
        clearInterval(poll);
        resolve(window.grecaptcha);
      } else if (Date.now() - started >= 8000) {
        clearInterval(poll);
        reject(new Error('reCAPTCHA did not load.'));
      }
    }, 100);
    if (!document.querySelector('script[src*="recaptcha/api.js"]')) {
      const script = document.createElement('script');
      script.src = 'https://www.google.com/recaptcha/api.js?render=explicit';
      script.async = true;
      script.defer = true;
      script.onerror = () => {
        clearInterval(poll);
        script.remove();
        reject(new Error('reCAPTCHA could not load.'));
      };
      document.head.appendChild(script);
    }
  }).catch((error) => {
    loading = undefined;
    throw error;
  });
  return loading;
}

export default function useFormRecaptcha() {
  const containerRef = useRef(null);
  const widget = useRef(null);
  const preparing = useRef(null);
  const pending = useRef(null);

  const prepare = useCallback(async () => {
    if (widget.current !== null) return;
    if (preparing.current) return preparing.current;
    preparing.current = (async () => {
      const api = await loadRecaptcha();
      if (!containerRef.current || widget.current !== null) return;
      widget.current = api.render(containerRef.current, {
        sitekey: SITE_KEY,
        size: 'invisible',
        badge: 'bottomleft',
        callback: (token) => pending.current?.(token),
        'error-callback': () => pending.current?.(''),
        'expired-callback': () => pending.current?.(''),
      });
    })().catch(() => {
      // Preserve the existing forms' direct-submit fallback when CAPTCHA fails.
    }).finally(() => { preparing.current = null; });
    return preparing.current;
  }, []);

  const getToken = useCallback(async () => {
    await prepare();
    if (widget.current === null) return '';
    return new Promise((resolve) => {
      const finish = (token) => {
        if (pending.current !== finish) return;
        pending.current = null;
        clearTimeout(timeout);
        try { window.grecaptcha.reset(widget.current); } catch { /* Widget removed. */ }
        resolve(token || '');
      };
      const timeout = setTimeout(() => finish(''), 5000);
      pending.current = finish;
      try {
        window.grecaptcha.execute(widget.current);
      } catch {
        finish('');
      }
    });
  }, [prepare]);

  useEffect(() => () => {
    pending.current?.('');
    if (widget.current !== null) {
      try { window.grecaptcha?.reset(widget.current); } catch { /* Widget removed. */ }
    }
  }, []);

  return { containerRef, prepare, getToken };
}
