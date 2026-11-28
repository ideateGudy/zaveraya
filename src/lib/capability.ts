export interface CapabilitySignals {
  reducedMotion: boolean;
  saveData: boolean;
  deviceMemory?: number;
  hardwareConcurrency?: number;
  webgl2: boolean;
  contextLost: boolean;
}

interface NavigatorWithHints extends Navigator {
  connection?: { saveData?: boolean };
  deviceMemory?: number;
}

export function detectCapabilitySignals(contextLost = false): CapabilitySignals {
  if (typeof window === "undefined") {
    return {
      reducedMotion: false,
      saveData: false,
      webgl2: false,
      contextLost,
    };
  }

  const nav = navigator as NavigatorWithHints;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const saveData = Boolean(nav.connection?.saveData);
  const deviceMemory = typeof nav.deviceMemory === "number" ? nav.deviceMemory : undefined;
  const hardwareConcurrency =
    typeof nav.hardwareConcurrency === "number" ? nav.hardwareConcurrency : undefined;

  let webgl2 = false;
  try {
    const canvas = document.createElement("canvas");
    webgl2 = Boolean(canvas.getContext("webgl2"));
  } catch {
    webgl2 = false;
  }

  return {
    reducedMotion,
    saveData,
    deviceMemory,
    hardwareConcurrency,
    webgl2,
    contextLost,
  };
}

/**
 * Returns true when the /studio configurator should stay on the static
 * pre-rendered preview instead of mounting a WebGL2 canvas.
 */
export function shouldUseStaticFallback(
  overrides?: Partial<CapabilitySignals>,
): boolean {
  const signals: CapabilitySignals = {
    ...detectCapabilitySignals(Boolean(overrides?.contextLost)),
    ...overrides,
  };

  if (signals.reducedMotion) return true;
  if (signals.saveData) return true;
  if (signals.contextLost) return true;
  if (!signals.webgl2) return true;
  if (signals.deviceMemory !== undefined && signals.deviceMemory <= 2) return true;
  if (signals.hardwareConcurrency !== undefined && signals.hardwareConcurrency <= 4) {
    return true;
  }

  return false;
}
