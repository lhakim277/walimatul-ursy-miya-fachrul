export function SigerSundaIcon({ className = "h-8 w-20" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 44"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {/* Central Siger Sunda peaked crown crest */}
      <path d="M60 5 C63 14, 70 20, 81 24 C91 27, 102 27, 112 31 C100 34, 88 33, 76 35 C69 36, 64 38, 60 40 C56 38, 51 36, 44 35 C32 33, 20 34, 8 31 C18 27, 29 27, 39 24 C50 20, 57 14, 60 5 Z" />
      {/* Inner Siger filigree lines */}
      <path d="M60 13 C64 20, 71 25, 83 28 C74 30, 66 31, 60 34 C54 31, 46 30, 37 28 C49 25, 56 20, 60 13 Z" />
      {/* Side scroll curls (ukiran Sunda) */}
      <path d="M35 28 C29 26, 25 22, 27 19 C29 17, 33 19, 32 22" />
      <path d="M85 28 C91 26, 95 22, 93 19 C91 17, 87 19, 88 22" />
      {/* Delicate kembang goyang / melati jewel dots */}
      <circle cx="60" cy="2.5" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="48" cy="14" r="1" fill="currentColor" stroke="none" />
      <circle cx="72" cy="14" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function MegaMendungCorner({
  position,
  tone = "light",
}: {
  position: "top-left" | "bottom-right";
  tone?: "light" | "dark";
}) {
  const positionClass =
    position === "top-left"
      ? "top-0 left-0"
      : "right-0 bottom-0 rotate-180";

  const colorClass =
    tone === "dark" ? "text-gold-soft/14" : "text-gold/14";

  return (
    <svg
      viewBox="0 0 180 120"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.15}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`pointer-events-none absolute h-28 w-44 sm:h-32 sm:w-52 ${colorClass} ${positionClass}`}
    >
      {/* Layered Mega Mendung cloud scrolls */}
      <path d="M-8 18 H48 C62 18, 66 8, 78 8 C90 8, 94 20, 108 20 C120 20, 126 12, 138 14 C148 16, 150 28, 138 32 H96 C82 32, 78 44, 62 44 H22 C10 44, 4 54, -8 54" />
      <path d="M-8 34 H40 C52 34, 56 26, 66 26 C76 26, 80 36, 94 36 C106 36, 112 28, 122 30" />
      <path d="M-8 68 H32 C46 68, 50 56, 64 56 C76 56, 80 66, 92 66 C102 66, 106 76, 94 80 H50 C36 80, 30 92, 14 92 H-8" />
      <path d="M-8 82 H24 C34 82, 38 74, 48 74 C56 74, 60 80, 70 80" />
      <path d="M-8 106 H16 C28 106, 32 98, 42 100" />
    </svg>
  );
}

export function MelatiDivider({
  className = "my-6",
  tone = "light",
}: {
  className?: string;
  tone?: "light" | "dark";
}) {
  const lineClass = tone === "dark" ? "bg-gold-soft/25" : "bg-line";
  const iconClass = tone === "dark" ? "text-gold-soft" : "text-gold";

  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center gap-3 ${iconClass} ${className}`}
    >
      <span className={`h-px w-12 ${lineClass}`} />
      <svg
        viewBox="0 0 32 16"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.2}
        className="h-4 w-8 shrink-0"
      >
        {/* Kawung / Melati floral motif */}
        <ellipse cx="16" cy="4.2" rx="2" ry="3.2" />
        <ellipse cx="16" cy="11.8" rx="2" ry="3.2" />
        <ellipse cx="11.2" cy="8" rx="3.2" ry="2" />
        <ellipse cx="20.8" cy="8" rx="3.2" ry="2" />
        <circle cx="16" cy="8" r="1.2" fill="currentColor" stroke="none" />
        <circle cx="4.5" cy="8" r="1" fill="currentColor" stroke="none" />
        <circle cx="27.5" cy="8" r="1" fill="currentColor" stroke="none" />
      </svg>
      <span className={`h-px w-12 ${lineClass}`} />
    </div>
  );
}
