"use client";

import { useInvitation } from "./InvitationProvider";

export function Toast() {
  const { toastMessage } = useInvitation();

  if (!toastMessage) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed bottom-[calc(4.5rem+env(safe-area-inset-bottom))] left-1/2 z-[70] -translate-x-1/2 lg:bottom-6"
    >
      <div
        id="toast"
        className="max-w-[calc(100vw-2rem)] rounded-sm border border-gold-soft/30 bg-teak px-5 py-3 text-center text-sm font-medium text-pearl"
      >
        {toastMessage}
      </div>
    </div>
  );
}
