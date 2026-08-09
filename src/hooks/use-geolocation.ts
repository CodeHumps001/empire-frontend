"use client";

import { useCallback, useState } from "react";

interface Coords {
  latitude: number;
  longitude: number;
}

/** Wraps the browser Geolocation API in a promise-friendly hook for clock-in/out. */
export function useGeolocation() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getLocation = useCallback((): Promise<Coords> => {
    setLoading(true);
    setError(null);

    return new Promise((resolve, reject) => {
      if (!("geolocation" in navigator)) {
        const msg = "Your browser doesn't support location services";
        setError(msg);
        setLoading(false);
        reject(new Error(msg));
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setLoading(false);
          resolve({ latitude: pos.coords.latitude, longitude: pos.coords.longitude });
        },
        (err) => {
          const msg =
            err.code === err.PERMISSION_DENIED
              ? "Location access was denied. Please enable it to clock in/out."
              : "Couldn't get your location. Please try again.";
          setError(msg);
          setLoading(false);
          reject(new Error(msg));
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 },
      );
    });
  }, []);

  return { getLocation, loading, error };
}
