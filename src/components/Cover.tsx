"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { WEDDING_DATA } from "@/lib/weddingData";
import { useInvitation } from "./InvitationProvider";
import { MegaMendungCorner, SigerSundaIcon } from "./SundaOrnaments";

export function Cover() {
  const { isOpen, guestName, openInvitation } = useInvitation();
  const [mounted, setMounted] = useState(true);

  useEffect(() => {
    if (!isOpen) return;
    const timer = setTimeout(() => setMounted(false), 480);
    return () => clearTimeout(timer);
  }, [isOpen]);

  if (!mounted) return null;

  return (
    <div
      id="cover"
      role="dialog"
      aria-modal="true"
      aria-label="Sampul Undangan Walimatul Ursy Mia dan Fachrul"
      className={`bg-sunda-cover fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto overflow-x-hidden overscroll-contain bg-pearl px-6 pt-[calc(1.75rem+env(safe-area-inset-top))] pb-[calc(1.75rem+env(safe-area-inset-bottom))] text-center text-teak transition-[opacity,transform] duration-500 ease-out sm:px-10 ${
        isOpen
          ? "pointer-events-none -translate-y-4 opacity-0"
          : "translate-y-0 opacity-100"
      }`}
    >
      {/* Subtle printed-card hairline frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-3 rounded-sm border border-gold/20 sm:inset-5"
      />

      {/* Sundanese Mega Mendung corner watermarks */}
      <MegaMendungCorner position="top-left" tone="light" />
      <MegaMendungCorner position="bottom-right" tone="light" />

      {/* Top Sunda Siger emblem */}
      <div className="relative z-[1] mx-auto flex w-full max-w-[400px] flex-col items-center">
        <SigerSundaIcon className="h-9 w-24 text-gold" />
        <p className="mt-2 text-[0.8125rem] font-medium text-gold">
          {WEDDING_DATA.eventTitle}
        </p>
      </div>

      {/* Center cover composition */}
      <div className="relative z-[1] mx-auto my-auto flex w-full max-w-[380px] flex-col items-center py-5">
        <div className="w-[min(58vw,224px)] overflow-hidden rounded-sm border border-line bg-ivory">
          <div className="relative aspect-[4/5] w-full overflow-hidden">
            <Image
              src="/images/couple-duo.webp"
              alt="Mia Siti Saniati dan Fachrul Septian Sutizar"
              width={960}
              height={1280}
              priority
              sizes="224px"
              className="hero-media-enter h-full w-full object-cover object-top"
            />
          </div>
        </div>

        <p className="hero-enter-1 mt-5 text-[0.8125rem] font-medium text-gold">
          {WEDDING_DATA.eventSubtitle}
        </p>

        <p className="hero-enter-1 mt-1.5 text-balance font-serif text-[clamp(2.5rem,10vw,3.5rem)] font-normal leading-[1.08] tracking-[-0.02em] text-teak">
          {WEDDING_DATA.coupleShort.bride} &amp;{" "}
          {WEDDING_DATA.coupleShort.groom}
        </p>

        <p className="hero-enter-2 mt-2 text-sm text-muted">
          {WEDDING_DATA.dateLabel}
        </p>

        {/* Guest card */}
        <div className="hero-enter-3 mt-5 w-full rounded-sm border border-line bg-ivory/80 px-5 py-3.5">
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

        <button
          id="openBtn"
          type="button"
          onClick={openInvitation}
          className="hero-enter-3 btn-primary mt-5 w-full"
        >
          Buka undangan
        </button>
      </div>

      {/* Host family footer line */}
      <div className="relative z-[1] mx-auto w-full max-w-[400px] border-t border-line pt-4">
        <p className="text-[0.8125rem] text-muted">{WEDDING_DATA.hostFamily}</p>
      </div>
    </div>
  );
}
