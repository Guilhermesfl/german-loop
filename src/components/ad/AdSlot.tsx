"use client";

import { useEffect, useRef } from "react";
import { flags } from "@/lib/flags";
import { useConsent } from "@/components/consent/ConsentProvider";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

export function AdSlot({ placement }: { placement: "summary" | "catalog" }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { consent } = useConsent();
  const ready = flags.adsEnabled && consent === "granted";

  useEffect(() => {
    if (!ready) return;
    const scriptId = "adsbygoogle-loader";
    if (!document.getElementById(scriptId)) {
      const script = document.createElement("script");
      script.id = scriptId;
      script.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js";
      script.async = true;
      document.body.appendChild(script);
    }
    if (window.adsbygoogle && containerRef.current?.firstChild) {
      try {
        // @ts-expect-error google ads types not available
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch (error) {
        console.warn("AdSense push failed", error);
      }
    }
  }, [ready]);

  if (!ready) {
    return null;
  }

  return (
    <div className="mt-6 w-full">
      <div
        ref={containerRef}
        className="flex min-h-[120px] w-full items-center justify-center rounded-xl border border-white/10 bg-slate-900/60 p-3 text-xs text-slate-400"
      >
        <span>Ad space ({placement})</span>
      </div>
    </div>
  );
}
