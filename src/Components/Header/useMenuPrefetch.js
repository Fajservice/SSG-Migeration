"use client";

import { useCallback, useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";

// Speculate only after menu interaction. Never download the whole catalog or
// compete with the hero image during the initial page load.
export default function useMenuPrefetch() {
  const router = useRouter();
  const pathname = usePathname();
  const warmed = useRef(new Map());
  const pending = useRef(new Map());

  const warmRoute = useCallback((path) => {
    const connection = navigator.connection;
    if (connection?.saveData || /(^|-)2g$/.test(connection?.effectiveType || "")) return;
    if (!path?.startsWith("/") || path.startsWith("//") || path === pathname) return;
    const now = Date.now();
    if (now - (warmed.current.get(path) || 0) < 60000) return;
    const timer = pending.current.get(path);
    if (timer !== undefined) {
      window.clearTimeout(timer);
      pending.current.delete(path);
    }
    warmed.current.set(path, now);
    // Keep repeated hovering bounded, and let Next invalidate stale entries.
    if (warmed.current.size > 64) warmed.current.delete(warmed.current.keys().next().value);
    router.prefetch(path, { onInvalidate: () => warmed.current.delete(path) });
  }, [pathname, router]);

  const warmItems = useCallback((items, limit = 2) => {
    // Replace speculative work when the visitor moves to a different submenu.
    pending.current.forEach(timer => window.clearTimeout(timer));
    pending.current.clear();
    items.filter(item => item.path && item.path !== pathname && !item.external)
      .slice(0, limit).forEach((item, index) => {
        const timer = window.setTimeout(() => {
          pending.current.delete(item.path);
          warmRoute(item.path);
        }, 150 * (index + 1));
        pending.current.set(item.path, timer);
      });
  }, [pathname, warmRoute]);

  useEffect(() => {
    const timers = pending.current;
    return () => {
      timers.forEach(timer => window.clearTimeout(timer));
      timers.clear();
    };
  }, [pathname]);

  return { warmRoute, warmItems };
}
