"use client";

import { useEffect, useState } from "react";
import { WEDDING_DATA, buildCalendarIcs } from "@/lib/weddingData";
import { CalendarIcon, CheckIcon, CopyIcon, MapPinIcon } from "./Icons";
import { useInvitation } from "./InvitationProvider";
import { MelatiDivider } from "./SundaOrnaments";

interface TimeLeft {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
}

const EVENT_DATE = new Date(WEDDING_DATA.eventTargetIso);
const FORMATTED_EVENT_DATE = new Intl.DateTimeFormat("id-ID", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Asia/Jakarta",
}).format(EVENT_DATE);

const TWO_DIGIT_FORMATTER = new Intl.NumberFormat("id-ID", {
  minimumIntegerDigits: 2,
  useGrouping: false,
});

const INITIAL_TIME: TimeLeft = {
  days: "00",
  hours: "00",
  minutes: "00",
  seconds: "00",
};

function computeTimeLeft(targetMs: number): TimeLeft {
  const diff = Math.max(0, targetMs - Date.now());
  return {
    days: TWO_DIGIT_FORMATTER.format(Math.floor(diff / 86_400_000)),
    hours: TWO_DIGIT_FORMATTER.format(
      Math.floor((diff % 86_400_000) / 3_600_000)
    ),
    minutes: TWO_DIGIT_FORMATTER.format(
      Math.floor((diff % 3_600_000) / 60_000)
    ),
    seconds: TWO_DIGIT_FORMATTER.format(Math.floor((diff % 60_000) / 1000)),
  };
}

export function Acara() {
  const { showToast } = useInvitation();
  const { event } = WEDDING_DATA;
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(INITIAL_TIME);
  const [copiedAddress, setCopiedAddress] = useState(false);

  const fullAddress = [event.locationTitle, ...event.locationLines].join(", ");

  useEffect(() => {
    const targetMs = new Date(WEDDING_DATA.eventTargetIso).getTime();
    const update = () => setTimeLeft(computeTimeLeft(targetMs));
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(fullAddress);
      setCopiedAddress(true);
      showToast("Alamat disalin ke papan klip");
      setTimeout(() => setCopiedAddress(false), 2000);
    } catch {
      showToast(
        "Gagal menyalin alamat. Silakan pilih dan salin teks secara manual"
      );
    }
  };

  const handleDownloadCalendar = () => {
    try {
      const icsContent = buildCalendarIcs();
      const blob = new Blob([icsContent], {
        type: "text/calendar;charset=utf-8",
      });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "walimatul-ursy-mia-fachrul.ics";
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      showToast("File kalender diunduh");
    } catch {
      showToast(
        "Gagal mengunduh file kalender. Coba lagi atau catat tanggal secara manual"
      );
    }
  };

  const countdownUnits = [
    { id: "d", value: timeLeft.days, label: "Hari" },
    { id: "h", value: timeLeft.hours, label: "Jam" },
    { id: "m", value: timeLeft.minutes, label: "Menit" },
    { id: "s", value: timeLeft.seconds, label: "Detik" },
  ];

  return (
    <section
      id="acara"
      aria-labelledby="acara-heading"
      className="bg-sunda-ivory scroll-mt-6 bg-ivory px-6 py-16 text-center sm:px-10 sm:py-20"
    >
      <div className="relative z-[1] mx-auto w-full max-w-[540px]">
        <p className="text-[0.8125rem] font-medium text-gold">Jadwal acara</p>
        <h2
          id="acara-heading"
          className="mt-2 text-balance font-serif text-[clamp(1.75rem,4vw,2.2rem)] font-normal leading-[1.2] tracking-[-0.015em] text-teak"
        >
          Waktu &amp; tempat
        </h2>

        {/* Centered invitation schedule block */}
        <div className="mt-8 rounded-sm border border-line bg-pearl px-6 py-8 sm:px-8">
          <h3 className="text-balance font-serif text-xl font-normal text-teak sm:text-2xl">
            {event.title}
          </h3>

          <p className="mt-4 text-base font-medium text-teak">
            {FORMATTED_EVENT_DATE}
          </p>
          <p className="mt-1 text-base text-ink">Pukul {event.time}</p>

          <MelatiDivider className="my-5" />

          <p className="text-base leading-[1.65] text-ink">
            <span className="block font-medium text-teak">
              {event.locationTitle}
            </span>
            {event.locationLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </p>

          <button
            type="button"
            onClick={handleCopyAddress}
            className="mt-3 inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-sm px-3 text-sm font-medium text-gold transition-colors hover:text-teak"
          >
            {copiedAddress ? (
              <CheckIcon className="h-4 w-4" />
            ) : (
              <CopyIcon className="h-4 w-4" />
            )}
            <span>{copiedAddress ? "Alamat tersalin" : "Salin alamat"}</span>
          </button>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <a
              href={WEDDING_DATA.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full sm:w-auto"
            >
              <MapPinIcon className="h-4 w-4" />
              <span>Buka Google Maps</span>
            </a>

            <button
              id="ics"
              type="button"
              onClick={handleDownloadCalendar}
              className="btn-secondary w-full sm:w-auto"
            >
              <CalendarIcon className="h-4 w-4" />
              <span>Simpan ke kalender</span>
            </button>
          </div>
        </div>

        {/* Integrated countdown directly below */}
        <div id="hitung" className="mt-8">
          <p className="text-[0.8125rem] font-medium text-muted">
            Menuju hari pelaksanaan
          </p>

          <div
            role="timer"
            aria-live="off"
            className="mt-3 grid grid-cols-4 divide-x divide-line rounded-sm border border-line bg-pearl py-4"
          >
            {countdownUnits.map((unit) => (
              <div key={unit.id} className="px-2">
                <span
                  id={unit.id}
                  className="block font-serif text-[1.75rem] font-normal leading-none text-teak tabular-nums sm:text-[2.1rem]"
                >
                  {unit.value}
                </span>
                <span className="mt-1.5 block text-[0.8125rem] font-medium text-muted">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
