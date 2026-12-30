"use client";

import { loadPrefs } from "@/lib/prefs";

let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!loadPrefs().soundEnabled) return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === "suspended") {
    void audioCtx.resume();
  }
  return audioCtx;
}

function playTone(
  freq: number,
  duration: number,
  type: OscillatorType,
  gainPeak: number,
  delay = 0
): void {
  const ctx = getCtx();
  if (!ctx) return;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const start = ctx.currentTime + delay;

  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);

  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(gainPeak, start + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(start);
  osc.stop(start + duration + 0.02);
}

export function playClick(): void {
  playTone(580, 0.045, "square", 0.035);
}

export function playScanBeep(): void {
  playTone(660, 0.07, "triangle", 0.05, 0);
  playTone(880, 0.09, "triangle", 0.045, 0.08);
}

export function playDiscoveryChime(): void {
  playTone(523.25, 0.09, "triangle", 0.06, 0);
  playTone(659.25, 0.09, "triangle", 0.06, 0.085);
  playTone(783.99, 0.11, "triangle", 0.06, 0.17);
  playTone(1046.5, 0.24, "square", 0.045, 0.26);
}

export function playStamp(): void {
  playTone(180, 0.09, "sawtooth", 0.06, 0);
  playTone(110, 0.12, "triangle", 0.07, 0.04);
}

export function playErrorBuzz(): void {
  playTone(220, 0.12, "sawtooth", 0.045, 0);
  playTone(165, 0.18, "sawtooth", 0.045, 0.11);
}
