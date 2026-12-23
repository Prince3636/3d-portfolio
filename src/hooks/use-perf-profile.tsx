"use client";

import * as React from "react";

export type MotionPref = "on" | "off" | null;

const MOTION_PREF_KEY = "portfolio:motion-pref";
let motionPref: MotionPref = null;
let motionInitialized = false;
const motionListeners = new Set<() => void>();

function ensureMotionInit() {
  if (motionInitialized || typeof window === "undefined") return;
  try {
    const v = localStorage.getItem(MOTION_PREF_KEY);
    motionPref = v === "on" || v === "off" ? v : null;
  } catch {
    /* storage blocked */
  }
  motionInitialized = true;
}

export function setMotionPreference(pref: MotionPref) {
  motionPref = pref;
  try {
    if (pref) localStorage.setItem(MOTION_PREF_KEY, pref);
    else localStorage.removeItem(MOTION_PREF_KEY);
  } catch {
    /* ignore */
  }
  motionListeners.forEach((l) => l());
}

export function enableMotion() {
  setMotionPreference("on");
}

function subscribeMotion(listener: () => void) {
  motionListeners.add(listener);
  return () => motionListeners.delete(listener);
}
function getMotionSnapshot(): MotionPref {
  ensureMotionInit();
  return motionPref;
}
function getMotionServerSnapshot(): MotionPref {
  return null;
}

export type PerfProfile = {
  reducedMotion: boolean;
  rawReducedMotion: boolean;
  motionEnabled: boolean;
  isMobile: boolean;
  lowEnd: boolean;
  disable3D: boolean;
  disableDecorative: boolean;
  particleCount: number;
  maxDpr: number;
  ready: boolean;
};

export function usePerfProfile(): PerfProfile {
  const [isMobile, setIsMobile] = React.useState(false);
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
    const mobileMq = matchMedia("(max-width: 768px)");
    setIsMobile(mobileMq.matches);
    const onMobileChange = () => setIsMobile(mobileMq.matches);
    mobileMq.addEventListener("change", onMobileChange);
    return () => mobileMq.removeEventListener("change", onMobileChange);
  }, []);

  const motionPref = React.useSyncExternalStore(
    subscribeMotion,
    getMotionSnapshot,
    getMotionServerSnapshot
  );

  return React.useMemo<PerfProfile>(() => {
    // Keep 3D and smooth animations active by default for full 3D experience
    const explicitlyOff = motionPref === "off";
    const reducedMotion = explicitlyOff;
    const motionEnabled = !explicitlyOff;
    const disable3D = explicitlyOff;
    const disableDecorative = explicitlyOff;
    const particleCount = disableDecorative ? 0 : isMobile ? 20 : 40;
    const maxDpr = isMobile ? 1.5 : 2;

    return {
      reducedMotion,
      rawReducedMotion: false,
      motionEnabled,
      isMobile,
      lowEnd: false,
      disable3D,
      disableDecorative,
      particleCount,
      maxDpr,
      ready: mounted,
    };
  }, [motionPref, isMobile, mounted]);
}
