"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { WEDDING_DATA } from "@/lib/weddingData";

type CoupleMember = (typeof WEDDING_DATA.couple)[number];

export function Mempelai() {
  const [bride, groom] = WEDDING_DATA.couple;
  const [preview, setPreview] = useState<CoupleMember | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const closePreview = useCallback(() => {
    setPreview(null);
    requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  }, []);

  useEffect(() => {
    if (!preview) return;
    closeBtnRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closePreview();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [preview, closePreview]);

  const members: Array<{ person: CoupleMember; role: string }> = [
    { person: bride, role: "Mempelai wanita" },
    { person: groom, role: "Mempelai pria" },
  ];

  return (
    <section
      id="couple"
      aria-labelledby="couple-heading"
      className="bg-sunda-ivory scroll-mt-6 bg-ivory px-6 py-16 text-center sm:px-10 sm:py-20"
    >
      <div className="relative z-[1] mx-auto w-full max-w-[540px]">
        {/* Salam pembuka */}
        <p className="text-[0.8125rem] font-medium text-gold">
          Bismillahirrahmanirrahim
        </p>
        <h2
          id="couple-heading"
          className="mt-2 text-balance font-serif text-[clamp(1.6rem,4vw,2.1rem)] font-normal italic leading-[1.25] tracking-[-0.015em] text-teak"
        >
          Assalamu’alaikum Warahmatullahi Wabarakatuh
        </h2>
        <p className="mx-auto mt-4 max-w-[44ch] text-base leading-[1.7] text-ink">
          Dengan memohon ridho dan rahmat Allah SWT, kami mengharapkan kehadiran
          Bapak/Ibu/Saudara/i untuk memberikan doa restu dalam acara{" "}
          <span className="font-medium text-teak">
            {WEDDING_DATA.eventSubtitle}
          </span>{" "}
          putra-putri kami:
        </p>

        {/* Symmetric couple portraits */}
        <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-7">
          {members.map(({ person, role }) => (
            <article
              key={person.name}
              className="flex flex-col items-center text-center"
            >
              <button
                type="button"
                onClick={(e) => {
                  triggerRef.current = e.currentTarget;
                  setPreview(person);
                }}
                aria-label={`Perbesar foto ${person.name}`}
                className="group block w-full max-w-[260px] cursor-pointer overflow-hidden rounded-sm border border-line bg-ivory p-0"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden">
                  <Image
                    src={person.image}
                    alt={person.name}
                    width={person.width}
                    height={person.height}
                    sizes="(max-width: 640px) 260px, 240px"
                    className="photo-zoom h-full w-full object-cover object-top"
                  />
                </div>
              </button>

              <p className="mt-4 text-[0.8125rem] font-medium text-gold">
                {role}
              </p>
              <h3 className="mt-1 text-balance font-serif text-[1.45rem] font-normal leading-[1.25] text-teak">
                {person.name}
              </h3>
              <p className="mt-2 text-base leading-[1.6] text-ink">
                {person.childOrder}
                <br />
                <span className="font-medium text-teak">{person.father}</span>
                <br />
                &amp;{" "}
                <span className="font-medium text-teak">{person.mother}</span>
              </p>
            </article>
          ))}
        </div>
      </div>

      {/* Keyboard-accessible portrait lightbox */}
      {preview && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Pratinjau foto ${preview.name}`}
          onClick={closePreview}
          className="fixed inset-0 z-[80] flex items-center justify-center overflow-y-auto overscroll-contain bg-teak-deep/85 p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[360px] rounded-sm border border-gold-soft/30 bg-teak p-5 text-pearl"
          >
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-sm bg-teak-deep">
              <Image
                src={preview.image}
                alt={preview.name}
                width={preview.width}
                height={preview.height}
                sizes="360px"
                className="h-full w-full object-cover object-top"
              />
            </div>

            <div className="mt-4 flex items-center justify-between gap-4">
              <p className="font-serif text-lg font-normal text-pearl">
                {preview.name}
              </p>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={closePreview}
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-sm border border-gold-soft/50 px-4 text-sm font-medium text-pearl transition-colors hover:bg-pearl hover:text-teak"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
