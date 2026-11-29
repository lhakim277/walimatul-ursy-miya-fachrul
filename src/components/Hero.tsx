"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { WEDDING_DATA } from "@/lib/weddingData";
import { useInvitation } from "./InvitationProvider";
import { MegaMendungCorner, SigerSundaIcon } from "./SundaOrnaments";

const DESKTOP_LINKS = [
  { id: "couple", href: "#couple", label: "Mempelai" },
  { id: "acara", href: "#acara", label: "Acara" },
  { id: "turut-mengundang", href: "#turut-mengundang", label: "Keluarga" },
  { id: "ucapan", href: "#ucapan", label: "Ucapan" },
] as const;

export function Hero() {
  const { guestName } = useInvitation();
  const [activeId, setActiveId] = useState<string>("couple");

  useEffect(() => {
    const elements = DESKTOP_LINKS.map((item) =>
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
  }, []);

  return (
    <header
      id="hero"
      aria-labelledby="hero-heading"
      className="bg-sunda-cover relative flex min-h-[100svh] flex-col justify-between overflow-hidden border-b border-line bg-pearl px-6 pt-[calc(1.75rem+env(safe-area-inset-top))] pb-[calc(4.75rem+env(safe-area-inset-bottom))] text-center text-teak sm:px-10 lg:sticky lg:top-0 lg:h-[100svh] lg:border-r lg:border-b-0 lg:border-line lg:py-8"
    >
      {/* Subtle architectural hairline inner frame like a printed Sundanese card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 rounded-sm border border-gold/18 sm:inset-4"
      />

      {/* Subtle Sundanese Mega Mendung corner watermarks on warm white paper */}
      <MegaMendungCorner position="top-left" tone="light" />
      <MegaMendungCorner position="bottom-right" tone="light" />

      {/* Top Sunda Siger crown emblem + title */}
      <div className="relative z-[1] mx-auto flex w-full max-w-[400px] flex-col items-center">
        <SigerSundaIcon className="h-9 w-24 text-gold" />
        <p className="mt-2 text-[0.8125rem] font-medium text-gold">
          {WEDDING_DATA.eventTitle}
        </p>
      </div>

      {/* Center invitation cover composition */}
      <div className="relative z-[1] mx-auto my-auto flex w-full max-w-[380px] flex-col items-center py-5">
        <div className="w-[min(60vw,230px)] overflow-hidden rounded-sm border border-line bg-ivory lg:w-[216px]">
          <div className="relative aspect-[4/5] w-full overflow-hidden">
            <Image
              src="/images/couple-duo.webp"
              alt="Mia Siti Saniati dan Fachrul Septian Sutijar"
              width={960}
              height={1280}
              priority
              sizes="(max-width: 1024px) 230px, 216px"
              className="hero-media-enter h-full w-full object-cover object-top"
            />
          </div>
        </div>

        <p className="hero-enter-1 mt-5 text-[0.8125rem] font-medium text-gold">
          {WEDDING_DATA.eventSubtitle}
        </p>

        <h1
          id="hero-heading"
          className="hero-enter-1 mt-1.5 text-balance font-serif text-[clamp(2.45rem,9vw,3.4rem)] font-normal leading-[1.08] tracking-[-0.02em] text-teak"
        >
          {WEDDING_DATA.coupleShort.bride} &amp;{" "}
          {WEDDING_DATA.coupleShort.groom}
        </h1>

        <p className="hero-enter-2 mt-2 text-sm text-muted">
          {WEDDING_DATA.dateLabel}
        </p>

        {/* Personalized guest block */}
        <div className="hero-enter-3 mt-5 w-full rounded-sm border border-line bg-ivory/75 px-5 py-3.5">
          <p className="text-[0.8125rem] font-medium text-gold">
            Wilujeng sumping · Kepada Yth.
          </p>
          <p
            id="guest"
            className="mt-1 break-words font-serif text-xl font-normal italic text-teak"
          >
            {guestName}
          </p>
        </div>

        <a
          href="#couple"
          className="hero-enter-3 btn-primary mt-5 w-full lg:hidden"
        >
          Buka undangan
        </a>
      </div>

      {/* Bottom leaf bar: desktop section links + host family */}
      <div className="relative z-[1] mx-auto w-full max-w-[400px] border-t border-line pt-4">
        <nav
          aria-label="Navigasi undangan"
          className="hidden items-center justify-center gap-6 pb-3 lg:flex"
        >
          {DESKTOP_LINKS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                onClick={() => setActiveId(item.id)}
                className={`relative pb-1 text-sm font-medium no-underline transition-colors ${
                  isActive ? "text-teak" : "text-muted hover:text-teak"
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute right-0 bottom-0 left-0 h-[1.5px] bg-gold"
                  />
                )}
              </Link>
            );
          })}
        </nav>
        <p className="text-[0.8125rem] text-muted">{WEDDING_DATA.hostFamily}</p>
      </div>
    </header>
  );
}
