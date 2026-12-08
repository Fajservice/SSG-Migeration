"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import ServiceIcon from "./ServiceIcon";

export default function ServiceTabsNav({ content }) {
  const pathname = usePathname().replace(/\/$/, "").toLowerCase();
  if (!content?.items?.length) return null;

  return (
    <nav className="service-landing__tabs" aria-label={content.label}>
      <div className="service-landing__tabs-inner">
        {content.items.map((item) => {
          const href = item.href.replace(/\/$/, "").toLowerCase();
          const isActive = pathname === href || (!item.end && href && pathname.startsWith(href + "/"));

          return (
            <Link
              key={item.label}
              href={item.href}
              prefetch={false}
              className={"service-landing__tab" + (isActive || item.active ? " is-active" : "")}
              aria-current={isActive ? "page" : undefined}
            >
              <ServiceIcon name={item.icon} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
