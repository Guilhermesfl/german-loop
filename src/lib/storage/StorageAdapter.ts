export type StoredSession = {
  id: string;
  topic: string;
  level: string;
  createdAt: number;
  progress: number;
  total: number;
};

export type StorageAdapter = {
  saveSession: (session: StoredSession) => void;
  listSessions: () => StoredSession[];
  saveConsent: (value: "granted" | "denied") => void;
  getConsent: () => "granted" | "denied" | null;
};
