"use client";

import { ConsentProvider } from "@/components/consent/ConsentProvider";

export function RootProviders({ children }: { children: React.ReactNode }) {
  return <ConsentProvider>{children}</ConsentProvider>;
}
