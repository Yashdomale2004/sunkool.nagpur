"use client";

import { useEffect, useState } from "react";
import { useGeolocation } from "@/lib/useGeolocation";

export default function LocationBadge() {
  const { status, city, requestLocation, denyLocation } = useGeolocation();
  const [promptOpen, setPromptOpen] = useState(true);

  useEffect(() => {
    if (!promptOpen) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setPromptOpen(false);
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [promptOpen]);

  const statusLabel =
    status === "locating"
      ? "📍 Locating…"
      : status === "granted"
        ? `📍 ${city ?? "Nagpur"} detected`
        : status === "error"
          ? "📍 Location unavailable"
          : null;

  return (
    <div
      className="fixed right-3 top-0 z-[60] flex items-center sm:right-6"
      style={{ height: "var(--header-height)" }}
    >
      {!promptOpen && statusLabel && (
        <span
          aria-live="polite"
          className="inline-flex items-center whitespace-nowrap rounded-full border border-white/15 bg-black/70 px-3 py-1.5 text-[11px] font-medium text-silver-soft backdrop-blur-md sm:px-4 sm:py-2 sm:text-xs"
        >
          {statusLabel}
        </span>
      )}

      {promptOpen && (
        <div
          role="dialog"
          aria-label="Location permission"
          className="fixed right-3 top-[calc(var(--header-height)+10px)] z-[70] w-[300px] rounded-2xl bg-white p-4 text-[#1f1f1f] shadow-[0_2px_6px_rgba(0,0,0,0.15),0_8px_24px_rgba(0,0,0,0.2)] sm:right-6 sm:w-[320px]"
        >
          <div className="flex items-start justify-between gap-2">
            <p className="text-[15px] font-medium leading-snug text-[#1f1f1f]">
              www.sunkool.in
              <br />
              wants to
            </p>
            <button
              type="button"
              onClick={() => setPromptOpen(false)}
              aria-label="Close"
              className="-mr-1 -mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[#5f6368] transition-colors hover:bg-black/[0.06]"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <div className="mt-2 flex items-center gap-2.5">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#5f6368"
              strokeWidth="1.8"
              className="shrink-0"
            >
              <path d="M12 22s7-7.58 7-12.5A7 7 0 0 0 5 9.5C5 14.42 12 22 12 22Z" strokeLinejoin="round" />
              <circle cx="12" cy="9.5" r="2.5" />
            </svg>
            <p className="text-[14px] leading-snug text-[#1f1f1f]">Know your location</p>
          </div>

          <div className="mt-4 flex flex-col gap-2">
            <button
              type="button"
              onClick={() => {
                setPromptOpen(false);
                requestLocation();
              }}
              className="w-full rounded-full bg-[#d3e3fd] px-4 py-2.5 text-[13px] font-medium text-[#0b57d0] transition-colors hover:bg-[#c3d9fc]"
            >
              Allow while visiting the site
            </button>
            <button
              type="button"
              onClick={() => {
                setPromptOpen(false);
                requestLocation();
              }}
              className="w-full rounded-full bg-[#d3e3fd] px-4 py-2.5 text-[13px] font-medium text-[#0b57d0] transition-colors hover:bg-[#c3d9fc]"
            >
              Allow this time
            </button>
            <button
              type="button"
              onClick={() => {
                setPromptOpen(false);
                denyLocation();
              }}
              className="w-full rounded-full bg-[#d3e3fd] px-4 py-2.5 text-[13px] font-medium text-[#0b57d0] transition-colors hover:bg-[#c3d9fc]"
            >
              Never allow
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
