import { StorageAdapter, StoredSession } from "@/lib/storage/StorageAdapter";

const STORAGE_KEY = "german-loop:sessions";
const CONSENT_KEY = "german-loop:consent";

export function createLocalStorageAdapter(): StorageAdapter {
  return {
    saveSession(session) {
      if (typeof window === "undefined") return;
      const existing = safeParse<StoredSession[]>(
        window.localStorage.getItem(STORAGE_KEY),
      ) || [];
      const updated = [session, ...existing].slice(0, 20);
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    },
    listSessions() {
      if (typeof window === "undefined") return [];
      return safeParse<StoredSession[]>(window.localStorage.getItem(STORAGE_KEY)) || [];
    },
    saveConsent(value) {
      if (typeof window === "undefined") return;
      window.localStorage.setItem(CONSENT_KEY, value);
    },
    getConsent() {
      if (typeof window === "undefined") return null;
      const stored = window.localStorage.getItem(CONSENT_KEY);
      if (stored === "granted" || stored === "denied") return stored;
      return null;
    },
  };
}

function safeParse<T>(value: string | null): T | null {
  if (!value) return null;
  try {
    return JSON.parse(value) as T;
  } catch (error) {
    console.error("Failed to parse stored value", error);
    return null;
  }
}
