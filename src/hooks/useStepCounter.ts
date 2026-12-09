// Step counter hook using DeviceMotionEvent (real sensor data, no simulation).
// Counts steps from acceleration peaks while walking with the phone.
// On desktop or unsupported devices, consumers should offer a fallback
// (e.g. "标记完成") — `motionAvailable` reports whether events are arriving.

import { useCallback, useEffect, useRef, useState } from "react";

/** Minimum interval between counted steps (ms) */
const MIN_STEP_INTERVAL_MS = 280;
/** Acceleration magnitude threshold to enter "peak" state */
const PEAK_THRESHOLD = 11.8;
/** Acceleration magnitude to reset to "valley" state */
const VALLEY_THRESHOLD = 10.2;

export function useStepCounter() {
  const [steps, setSteps] = useState(0);
  const [counting, setCounting] = useState(false);
  /** null = not tested yet, true = motion events arriving, false = device doesn't support */
  const [motionAvailable, setMotionAvailable] = useState<boolean | null>(null);

  const smoothRef = useRef(10);
  const aboveRef = useRef(false);
  const lastStepRef = useRef(0);
  const noEventTimerRef = useRef<number | null>(null);

  const handleMotion = useCallback((e: DeviceMotionEvent) => {
    const acc = e.accelerationIncludingGravity;
    if (!acc) return;
    setMotionAvailable(true);
    if (noEventTimerRef.current) {
      window.clearTimeout(noEventTimerRef.current);
    }
    const mag = Math.sqrt((acc.x ?? 0) ** 2 + (acc.y ?? 0) ** 2 + (acc.z ?? 0) ** 2);
    // Low-pass filter to smooth the signal
    smoothRef.current = smoothRef.current * 0.75 + mag * 0.25;
    const s = smoothRef.current;
    const now = Date.now();
    if (!aboveRef.current && s > PEAK_THRESHOLD) {
      aboveRef.current = true;
      if (now - lastStepRef.current > MIN_STEP_INTERVAL_MS) {
        lastStepRef.current = now;
        setSteps((prev) => prev + 1);
      }
    } else if (aboveRef.current && s < VALLEY_THRESHOLD) {
      aboveRef.current = false;
    }
  }, []);

  const start = useCallback(async (): Promise<boolean> => {
    if (!("DeviceMotionEvent" in window)) {
      setMotionAvailable(false);
      return false;
    }
    // iOS 13+ requires explicit permission
    const dme = DeviceMotionEvent as unknown as {
      requestPermission?: () => Promise<"granted" | "denied">;
    };
    if (typeof dme.requestPermission === "function") {
      try {
        const res = await dme.requestPermission();
        if (res !== "granted") {
          setMotionAvailable(false);
          return false;
        }
      } catch {
        setMotionAvailable(false);
        return false;
      }
    }
    window.addEventListener("devicemotion", handleMotion);
    setCounting(true);
    // If no event arrives within 2.5s, treat as unsupported (e.g. desktop)
    noEventTimerRef.current = window.setTimeout(() => {
      setMotionAvailable((prev) => (prev === true ? true : false));
    }, 2500);
    return true;
  }, [handleMotion]);

  const stop = useCallback(() => {
    window.removeEventListener("devicemotion", handleMotion);
    if (noEventTimerRef.current) {
      window.clearTimeout(noEventTimerRef.current);
      noEventTimerRef.current = null;
    }
    setCounting(false);
  }, [handleMotion]);

  const reset = useCallback(() => setSteps(0), []);

  // Cleanup on unmount
  useEffect(() => () => stop(), [stop]);

  return { steps, counting, motionAvailable, start, stop, reset, setSteps };
}
