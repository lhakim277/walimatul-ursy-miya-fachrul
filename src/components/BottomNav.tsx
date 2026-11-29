"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useInvitation } from "./InvitationProvider";

const NAV_ITEMS = [
  { id: "couple", href: "#couple", label: "Mempelai" },
  { id: "acara", href: "#acara", label: "Acara" },
  { id: "turut-mengundang", href: "#turut-mengundang", label: "Keluarga" },
  { id: "ucapan", href: "#ucapan", label: "Ucapan" },
] as const;

export function BottomNav() {
  const { isOpen } = useInvitation();
  const [activeId, setActiveId] = useState<string>("couple");

  useEffect(() => {
    if (!isOpen) return;

    const elements = NAV_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -45% 0px",
        threshold: [0.1, 0.35],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <nav
      aria-label="Navigasi seluler"
      className="fixed right-0 bottom-0 left-0 z-40 border-t border-line bg-pearl pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      <div className="mx-auto grid max-w-[540px] grid-cols-4">
        {NAV_ITEMS.map(({ id, href, label }) => {
          const isActive = activeId === id;

          return (
            <Link
              key={href}
              href={href}
              aria-current={isActive ? "location" : undefined}
              onClick={() => setActiveId(id)}
              className={`relative flex min-h-[48px] items-center justify-center px-2 text-[0.8125rem] font-medium no-underline transition-colors ${
                isActive ? "text-teak" : "text-muted hover:text-teak"
              }`}
            >
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute top-0 right-4 left-4 h-[2px] bg-gold"
                />
              )}
              <span>{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
