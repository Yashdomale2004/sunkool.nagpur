"use client";

import { useCallback, useState } from "react";

export type LocationStatus = "idle" | "locating" | "granted" | "error";

interface LocationState {
  status: LocationStatus;
  city: string | null;
}

const INITIAL_STATE: LocationState = { status: "idle", city: null };

// Reverse-geocodes via OpenStreetMap's free Nominatim API (no key required).
async function reverseGeocodeCity(
  latitude: number,
  longitude: number
): Promise<string | null> {
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}&zoom=10&addressdetails=1`,
      { headers: { Accept: "application/json" } }
    );
    if (!res.ok) return null;
    const data = await res.json();
    const address = data?.address ?? {};
    return address.city || address.town || address.village || address.county || null;
  } catch {
    return null;
  }
}

export function useGeolocation() {
  const [state, setState] = useState<LocationState>(INITIAL_STATE);

  const requestLocation = useCallback(() => {
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      setState({ status: "error", city: null });
      return;
    }

    setState({ status: "locating", city: null });

    // Only called on user click — triggers the browser's own native
    // permission prompt. Never called automatically on mount, and no
    // custom UI is drawn to imitate that prompt.
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const city = await reverseGeocodeCity(
          position.coords.latitude,
          position.coords.longitude
        );
        setState({ status: "granted", city });
      },
      () => {
        setState({ status: "error", city: null });
      },
      { enableHighAccuracy: false, timeout: 10_000, maximumAge: 5 * 60_000 }
    );
  }, []);

  return { ...state, requestLocation };
}
