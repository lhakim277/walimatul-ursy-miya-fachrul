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
  guestName: string;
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
  const [guestName, setGuestName] = useState(initialGuestName);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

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

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
    };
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
        guestName,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </InvitationContext.Provider>
  );
}
