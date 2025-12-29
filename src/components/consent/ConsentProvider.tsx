"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { createLocalStorageAdapter } from "@/lib/storage/indexedDbAdapter";

export type Consent = "unknown" | "granted" | "denied";

type ConsentContextValue = {
  consent: Consent;
  setConsent: (consent: Consent) => void;
};

const ConsentContext = createContext<ConsentContextValue | undefined>(undefined);

export function ConsentProvider({ children }: { children: React.ReactNode }) {
  const adapter = useMemo(() => createLocalStorageAdapter(), []);
  const [consent, setConsent] = useState<Consent>("unknown");
  const [isHydrated, setIsHydrated] = useState(false);

  // Mark component as hydrated on first client render
  useEffect(() => {
    setIsHydrated(true);
  }, []);

  // Load consent from storage after hydration
  useEffect(() => {
    if (!isHydrated) return;
    const stored = adapter.getConsent();
    if (stored) {
      setConsent(stored);
    }
  }, [isHydrated, adapter]);

  const handleSet = (value: Consent) => {
    if (value === "granted" || value === "denied") {
      adapter.saveConsent(value);
    }
    setConsent(value);
  };

  return (
    <ConsentContext.Provider value={{ consent, setConsent: handleSet }}>
      {children}
      {isHydrated && consent === "unknown" && <ConsentBanner onDecision={handleSet} />}
    </ConsentContext.Provider>
  );
}

export function useConsent() {
  const ctx = useContext(ConsentContext);
  if (!ctx) throw new Error("useConsent must be used inside ConsentProvider");
  return ctx;
}

type BannerProps = {
  onDecision: (value: Consent) => void;
};

function ConsentBanner({ onDecision }: BannerProps) {
  return (
    <div className="fixed bottom-3 left-3 right-3 z-50 flex flex-col gap-3 rounded-2xl border border-white/10 bg-slate-900/95 p-4 shadow-xl backdrop-blur">
      <div className="flex flex-col gap-1">
        <p className="text-sm font-semibold text-white">Consent for ads & analytics</p>
        <p className="text-xs text-slate-200/80">
          We use minimal ads and anonymous analytics to keep the app free. No personal data is stored.
        </p>
      </div>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          className="cursor-pointer rounded-lg bg-emerald-400 px-3 py-2 text-sm font-semibold text-emerald-950 hover:bg-emerald-300 focus-visible:outline-none focus-visible:ring focus-visible:ring-emerald-200"
          onClick={() => onDecision("granted")}
        >
          Allow
        </button>
        <button
          type="button"
          className="cursor-pointer rounded-lg border border-white/15 px-3 py-2 text-sm font-semibold text-white hover:border-white/30 focus-visible:outline-none focus-visible:ring focus-visible:ring-white/30"
          onClick={() => onDecision("denied")}
        >
          Deny
        </button>
      </div>
    </div>
  );
}
