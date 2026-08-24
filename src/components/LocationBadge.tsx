"use client";

import { useGeolocation } from "@/lib/useGeolocation";

export default function LocationBadge() {
  const { status, city, requestLocation } = useGeolocation();

  const label =
    status === "locating"
      ? "📍 Locating…"
      : status === "granted"
        ? `📍 ${city ?? "Nagpur"} detected`
        : status === "error"
          ? "📍 Location unavailable"
          : "📍 Allow location";

  return (
    <div
      className="fixed right-3 top-0 z-[60] flex items-center sm:right-6"
      style={{ height: "var(--header-height)" }}
    >
      <button
        type="button"
        onClick={requestLocation}
        disabled={status === "locating"}
        aria-live="polite"
        className="inline-flex items-center whitespace-nowrap rounded-full border border-white/15 bg-black/70 px-3 py-1.5 text-[11px] font-medium text-silver-soft backdrop-blur-md transition-colors hover:border-electric/50 hover:text-white disabled:cursor-default sm:px-4 sm:py-2 sm:text-xs"
      >
        {label}
      </button>
    </div>
  );
}
