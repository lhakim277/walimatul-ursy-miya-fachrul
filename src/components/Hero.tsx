"use client";

import Image from "next/image";
import Link from "next/link";
import { WEDDING_DATA } from "@/lib/weddingData";
import { useInvitation } from "./InvitationProvider";
import { MusicPlayer } from "./MusicPlayer";

const DESKTOP_LINKS = [
  { href: "#couple", label: "Mempelai" },
  { href: "#acara", label: "Acara" },
  { href: "#turut-mengundang", label: "Keluarga" },
  { href: "#ucapan", label: "Ucapan" },
] as const;

export function Hero() {
  const { guestName } = useInvitation();

  return (
    <header
      id="hero"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[100svh] flex-col justify-between bg-teak px-6 pt-[calc(1.5rem+env(safe-area-inset-top))] pb-8 text-center text-pearl sm:px-10 lg:sticky lg:top-0 lg:h-[100svh] lg:border-r lg:border-gold-soft/20 lg:py-8"
    >
      {/* Top bar inside cover leaf: label + music toggle */}
      <div className="mx-auto flex w-full max-w-[400px] items-center justify-between gap-3">
        <p className="text-[0.8125rem] font-medium text-gold-soft">
          {WEDDING_DATA.eventTitle}
        </p>
        <MusicPlayer />
      </div>

      {/* Center invitation cover composition */}
      <div className="mx-auto my-auto flex w-full max-w-[380px] flex-col items-center py-6">
        <div className="w-[min(64vw,240px)] overflow-hidden rounded-sm border border-gold-soft/35 bg-teak-deep lg:w-[220px]">
          <div className="relative aspect-[4/5] w-full overflow-hidden">
            <Image
              src="/images/couple-duo.webp"
              alt="Mia Siti Saniati dan Fachrul Septian Sutijar"
              width={960}
              height={1280}
              priority
              sizes="(max-width: 1024px) 240px, 220px"
              className="hero-media-enter h-full w-full object-cover object-top"
            />
          </div>
        </div>

        <p className="hero-enter-1 mt-6 text-[0.8125rem] font-medium text-gold-soft">
          {WEDDING_DATA.eventSubtitle}
        </p>

        <h1
          id="hero-heading"
          className="hero-enter-1 mt-1.5 text-balance font-serif text-[clamp(2.5rem,9vw,3.5rem)] font-normal leading-[1.08] tracking-[-0.02em] text-pearl"
        >
          {WEDDING_DATA.coupleShort.bride} &amp;{" "}
          {WEDDING_DATA.coupleShort.groom}
        </h1>

        <p className="hero-enter-2 mt-2 text-sm text-sand-light">
          {WEDDING_DATA.dateLabel}
        </p>

        {/* Personalized guest block */}
        <div className="hero-enter-3 mt-6 w-full rounded-sm border border-gold-soft/25 bg-teak-deep/60 px-5 py-3.5">
          <p className="text-[0.8125rem] text-sand-muted">
            Kepada Yth. Bapak/Ibu/Saudara/i
          </p>
          <p
            id="guest"
            className="mt-1 break-words font-serif text-xl font-normal italic text-pearl"
          >
            {guestName}
          </p>
        </div>

        <a
          href="#couple"
          className="hero-enter-3 btn-primary mt-6 w-full lg:hidden"
        >
          Buka undangan
        </a>
      </div>

      {/* Bottom leaf bar: desktop section links + host family */}
      <div className="mx-auto w-full max-w-[400px] border-t border-gold-soft/15 pt-4">
        <nav
          aria-label="Navigasi undangan"
          className="hidden items-center justify-center gap-5 pb-3 lg:flex"
        >
          {DESKTOP_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-sand-light no-underline transition-colors hover:text-pearl"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <p className="text-[0.8125rem] text-sand-muted">
          {WEDDING_DATA.hostFamily}
        </p>
      </div>
    </header>
  );
}
