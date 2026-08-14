"use client";

export type HapticPattern = "light" | "medium" | "heavy" | "success" | "warning" | "error";

/**
 * Triggers subtle device vibration feedback if supported by the hardware/browser.
 */
export function triggerHaptic(pattern: HapticPattern = "light"): boolean {
  if (typeof window === "undefined" || !("vibrate" in navigator)) {
    return false;
  }

  try {
    switch (pattern) {
      case "light":
        navigator.vibrate(10);
        break;
      case "medium":
        navigator.vibrate(20);
        break;
      case "heavy":
        navigator.vibrate(35);
        break;
      case "success":
        // Double pulse sequence
        navigator.vibrate([15, 30, 15]);
        break;
      case "warning":
        navigator.vibrate([25, 40, 25]);
        break;
      case "error":
        // Triple error sequence
        navigator.vibrate([30, 50, 30, 50, 30]);
        break;
      default:
        navigator.vibrate(10);
    }
    return true;
  } catch (err) {
    return false;
  }
}
