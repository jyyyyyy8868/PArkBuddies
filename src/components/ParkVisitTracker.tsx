// Park visit tracker (no UI)
// Mounted in the app root: periodically checks the user's current location
// against park geofences, and feeds results into useVisitStore to accumulate dwell time.
// Location source is the store's userLocation (real geolocation or demo simulated location).

import { useEffect } from "react";
import { useAppStore } from "@/store/useAppStore";
import { useVisitStore, VISIT_TICK_INTERVAL } from "@/store/useVisitStore";
import { locationService } from "@/services/serviceFactory";

function findCurrentParkId(): string | null {
  const { userLocation, parks } = useAppStore.getState();
  if (!userLocation) return null;
  for (const park of parks) {
    if (locationService.isInParkRange(userLocation.lng, userLocation.lat, park)) {
      return park.id;
    }
  }
  return null;
}

export default function ParkVisitTracker() {
  useEffect(() => {
    const check = () => {
      const { userLocation } = useAppStore.getState();
      const parkId = findCurrentParkId();
      useVisitStore.getState().tick(parkId, userLocation?.isDemo ?? false);
    };

    check();
    const timer = setInterval(check, VISIT_TICK_INTERVAL);
    return () => clearInterval(timer);
  }, []);

  return null;
}
