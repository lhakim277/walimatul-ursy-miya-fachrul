"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { getSupabaseClient } from "@/lib/supabaseClient";
import { useInvitation } from "./InvitationProvider";

interface WishItem {
  id: string;
  n: string;
  a: string;
  t: string;
}

interface FormErrors {
  name?: string;
  message?: string;
}

const STORAGE_KEY = "wishes-walimatul-ursy-mia-fachrul";
const ATTENDANCE_OPTIONS = [
  "Hadir",
  "Belum pasti",
  "Tidak dapat hadir",
] as const;

const COUNT_FORMATTER = new Intl.NumberFormat("id-ID");

function readLocalWishes(): WishItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (item): item is { id?: string; n: string; a: string; t: string } =>
          item &&
          typeof item.n === "string" &&
          typeof item.a === "string" &&
          typeof item.t === "string"
      )
      .map((item, idx) => ({
        id: item.id ?? `local-${idx}-${item.n}`,
        n: item.n,
        a: item.a,
        t: item.t,
      }));
  } catch {
    return [];
  }
}

export function RSVP() {
  const { showToast } = useInvitation();
  const [name, setName] = useState("");
  const [attendance, setAttendance] = useState<string>(ATTENDANCE_OPTIONS[0]);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [wishes, setWishes] = useState<WishItem[]>([]);
  const [submitting, setSubmitting] = useState(false);

  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const messageInputRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    let active = true;

    async function loadWishes() {
      const supabase = getSupabaseClient();
      if (supabase) {
        try {
          const { data, error } = await supabase
            .from("wishes")
            .select("id, name, attendance, message")
            .order("created_at", { ascending: true });

          if (!error && Array.isArray(data) && active) {
            setWishes(
              data.map((row) => ({
                id: String(row.id),
                n: String(row.name),
                a: String(row.attendance),
                t: String(row.message),
              }))
            );
            return;
          }
        } catch {
          // Fall back to localStorage below
        }
      }

      if (active) {
        setWishes(readLocalWishes());
      }
    }

    loadWishes();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const hasUnsavedChanges =
      !submitting && (name.trim().length > 0 || message.trim().length > 0);
    if (!hasUnsavedChanges) return;

    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
      event.preventDefault();
    };
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [name, message, submitting]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedMessage = message.trim();

    const nextErrors: FormErrors = {};
    if (!trimmedName) {
      nextErrors.name = "Mohon isi nama Anda terlebih dahulu.";
    }
    if (!trimmedMessage) {
      nextErrors.message = "Mohon tuliskan ucapan atau doa untuk mempelai.";
    }

    if (nextErrors.name || nextErrors.message) {
      setErrors(nextErrors);
      if (nextErrors.name) {
        nameInputRef.current?.focus();
      } else {
        messageInputRef.current?.focus();
      }
      return;
    }

    setErrors({});
    setSubmitting(true);
    const newWish: WishItem = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      n: trimmedName,
      a: attendance,
      t: trimmedMessage,
    };

    const supabase = getSupabaseClient();
    let savedToSupabase = false;

    if (supabase) {
      try {
        const { data, error } = await supabase
          .from("wishes")
          .insert({
            name: newWish.n,
            attendance: newWish.a,
            message: newWish.t,
          })
          .select("id")
          .single();

        if (!error) {
          if (data?.id) {
            newWish.id = String(data.id);
          }
          savedToSupabase = true;
        }
      } catch {
        // Fallback to localStorage
      }
    }

    setWishes((prev) => {
      const updated = [...prev, newWish];
      if (!savedToSupabase) {
        try {
          localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(updated.map(({ n, a, t }) => ({ n, a, t })))
          );
        } catch {
          // Ignore storage quota errors
        }
      }
      return updated;
    });

    setName("");
    setAttendance(ATTENDANCE_OPTIONS[0]);
    setMessage("");
    setSubmitting(false);
    showToast("Ucapan terkirim. Terima kasih");
  };

  const attendingCount = wishes.filter((w) => w.a === "Hadir").length;

  return (
    <section
      id="ucapan"
      aria-labelledby="ucapan-heading"
      className="bg-sunda-ivory scroll-mt-6 bg-ivory px-6 py-16 sm:px-10 sm:py-20"
    >
      <div className="relative z-[1] mx-auto w-full max-w-[540px]">
        <div className="text-center">
          <p className="text-[0.8125rem] font-medium text-gold">
            Konfirmasi &amp; doa
          </p>
          <h2
            id="ucapan-heading"
            className="mt-2 text-balance font-serif text-[clamp(1.75rem,4vw,2.2rem)] font-normal leading-[1.2] tracking-[-0.015em] text-teak"
          >
            Doa &amp; ucapan
          </h2>
          <p className="mx-auto mt-3 max-w-[40ch] text-base text-ink">
            Konfirmasi kehadiran dan tuliskan doa restu untuk kedua mempelai.
          </p>
        </div>

        <form
          id="wf"
          noValidate
          onSubmit={handleSubmit}
          className="mt-8 grid gap-5 rounded-sm border border-line bg-pearl p-5 sm:p-6"
        >
          <div>
            <label
              htmlFor="wn"
              className="mb-1.5 block text-sm font-medium text-ink"
            >
              Nama lengkap
            </label>
            <input
              ref={nameInputRef}
              id="wn"
              name="name"
              type="text"
              required
              maxLength={60}
              autoComplete="name"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "wn-error" : undefined}
              placeholder="cth. Budi Santoso…"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) {
                  setErrors((prev) => ({ ...prev, name: undefined }));
                }
              }}
              className="min-h-[48px] w-full rounded-sm border border-line bg-pearl px-3.5 py-2.5 text-base text-ink placeholder:text-muted/70 focus-visible:border-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50"
            />
            {errors.name && (
              <p
                id="wn-error"
                role="alert"
                className="mt-1.5 text-sm font-medium text-error"
              >
                {errors.name}
              </p>
            )}
          </div>

          <fieldset className="m-0 border-0 p-0">
            <legend className="mb-1.5 block text-sm font-medium text-ink">
              Kehadiran
            </legend>
            <div className="grid grid-cols-3 gap-2">
              {ATTENDANCE_OPTIONS.map((option) => {
                const selected = attendance === option;
                const shortLabel =
                  option === "Tidak dapat hadir" ? "Berhalangan" : option;

                return (
                  <label key={option} className="relative block cursor-pointer">
                    <input
                      type="radio"
                      name="attendance"
                      value={option}
                      checked={selected}
                      onChange={() => setAttendance(option)}
                      className="peer sr-only"
                    />
                    <span
                      className={`flex min-h-[48px] w-full items-center justify-center rounded-sm border px-2 py-2 text-center text-sm font-medium transition-colors duration-150 peer-focus-visible:ring-2 peer-focus-visible:ring-gold peer-focus-visible:ring-offset-2 ${
                        selected
                          ? "border-teak bg-teak text-pearl"
                          : "border-line bg-pearl text-ink hover:border-teak"
                      }`}
                    >
                      {shortLabel}
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <div>
            <label
              htmlFor="wt"
              className="mb-1.5 block text-sm font-medium text-ink"
            >
              Ucapan &amp; doa
            </label>
            <textarea
              ref={messageInputRef}
              id="wt"
              name="message"
              required
              maxLength={400}
              autoComplete="off"
              rows={3}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? "wt-error" : undefined}
              placeholder="cth. Semoga menjadi keluarga sakinah, mawaddah, warahmah…"
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (errors.message) {
                  setErrors((prev) => ({ ...prev, message: undefined }));
                }
              }}
              className="w-full resize-y rounded-sm border border-line bg-pearl px-3.5 py-2.5 text-base text-ink placeholder:text-muted/70 focus-visible:border-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50"
            />
            {errors.message && (
              <p
                id="wt-error"
                role="alert"
                className="mt-1.5 text-sm font-medium text-error"
              >
                {errors.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-70"
          >
            {submitting && (
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-4 w-4 animate-spin"
                fill="none"
              >
                <circle
                  cx="12"
                  cy="12"
                  r="9"
                  stroke="currentColor"
                  strokeOpacity="0.3"
                  strokeWidth="2.5"
                />
                <path
                  d="M21 12a9 9 0 0 0-9-9"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
            )}
            <span>{submitting ? "Mengirim…" : "Kirim ucapan"}</span>
          </button>
        </form>

        {/* Wishes list */}
        <div className="mt-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-3">
            <h3 className="font-serif text-lg font-normal text-teak">
              Daftar ucapan
            </h3>
            <p className="text-sm text-muted tabular-nums">
              {COUNT_FORMATTER.format(wishes.length)} ucapan ·{" "}
              {COUNT_FORMATTER.format(attendingCount)} hadir
            </p>
          </div>

          <div
            id="wishes"
            className="max-h-[380px] divide-y divide-line overflow-y-auto overscroll-contain"
          >
            {wishes.length === 0 ? (
              <p id="emp" className="py-8 text-center text-base text-muted">
                Belum ada ucapan. Jadilah yang pertama mendoakan Mia &amp;
                Fachrul.
              </p>
            ) : (
              wishes
                .slice()
                .reverse()
                .map((wish) => (
                  <article key={wish.id} className="wish-item py-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="text-base font-medium text-teak">
                        {wish.n}
                      </h4>
                      <span className="text-[0.8125rem] font-medium text-gold">
                        {wish.a}
                      </span>
                    </div>
                    <p className="mt-1 break-words text-base leading-[1.65] text-ink [overflow-wrap:anywhere]">
                      {wish.t}
                    </p>
                  </article>
                ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
