"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

interface InvitationContextValue {
  isOpen: boolean;
  guestName: string;
  openInvitation: () => void;
  registerMusicStarter: (starter: (() => void) | null) => void;
  toastMessage: string | null;
  showToast: (message: string) => void;
}

const InvitationContext = createContext<InvitationContextValue | null>(null);

export function useInvitation() {
  const ctx = useContext(InvitationContext);
  if (!ctx) {
    throw new Error("useInvitation must be used within InvitationProvider");
  }
  return ctx;
}

interface InvitationProviderProps {
  initialGuestName: string;
  children: ReactNode;
}

export function InvitationProvider({
  initialGuestName,
  children,
}: InvitationProviderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [guestName, setGuestName] = useState(initialGuestName);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const musicStarterRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    try {
      const to = new URLSearchParams(window.location.search).get("to");
      if (to && to.trim()) {
        setGuestName(to.trim().slice(0, 60));
      }
    } catch {
      // Ignore malformed URLs
    }
  }, []);

  // Lock page scrolling while the separated Cover screen is displayed
  useEffect(() => {
    if (!isOpen) {
      document.body.classList.add("locked");
    } else {
      document.body.classList.remove("locked");
    }
    return () => {
      document.body.classList.remove("locked");
    };
  }, [isOpen]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const registerMusicStarter = useCallback((starter: (() => void) | null) => {
    musicStarterRef.current = starter;
  }, []);

  const openInvitation = useCallback(() => {
    // Trigger YouTube playback synchronously inside the click gesture (iOS Safari safe)
    musicStarterRef.current?.();
    setIsOpen(true);
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = setTimeout(() => {
      setToastMessage(null);
    }, 2600);
  }, []);

  return (
    <InvitationContext.Provider
      value={{
        isOpen,
        guestName,
        openInvitation,
        registerMusicStarter,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </InvitationContext.Provider>
  );
}

export function InvitationShell({ children }: { children: ReactNode }) {
  const { isOpen } = useInvitation();

  return (
    <div
      inert={!isOpen}
      aria-hidden={!isOpen || undefined}
      className={`min-h-[100svh] transition-opacity duration-500 lg:grid lg:grid-cols-[minmax(380px,43%)_1fr] lg:items-start ${
        isOpen ? "opacity-100" : "opacity-0"
      }`}
    >
      {children}
    </div>
  );
}
