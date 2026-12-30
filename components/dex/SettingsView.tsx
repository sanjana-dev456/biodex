"use client";

import { useEffect, useState } from "react";
import { Globe, Volume2, VolumeX, RotateCcw, Wifi, CheckCircle2, AlertCircle } from "lucide-react";
import { SUPPORTED_LANGUAGES } from "@/types/biodex";
import { loadPrefs, savePrefs } from "@/lib/prefs";
import { resetToStarterSpecimens } from "@/lib/db";
import { playClick, playDiscoveryChime } from "@/lib/sfx";

export function SettingsView() {
  const [lang, setLang] = useState("en");
  const [sound, setSound] = useState(true);
  const [aiStatus, setAiStatus] = useState<{
    configured: boolean;
    modelHint: string | null;
  } | null>(null);
  const [resetDone, setResetDone] = useState(false);

  useEffect(() => {
    const prefs = loadPrefs();
    setLang(prefs.preferredLanguage);
    setSound(prefs.soundEnabled);

    fetch("/api/status")
      .then((r) => r.json())
      .then((d: { aiConfigured?: boolean; modelHint?: string | null }) =>
        setAiStatus({
          configured: Boolean(d.aiConfigured),
          modelHint: d.modelHint ?? null,
        })
      )
      .catch(() => setAiStatus({ configured: false, modelHint: null }));
  }, []);

  function updateLang(nextLang: string) {
    setLang(nextLang);
    savePrefs({ preferredLanguage: nextLang, soundEnabled: sound });
    playClick();
  }

  function toggleSound() {
    const next = !sound;
    setSound(next);
    savePrefs({ preferredLanguage: lang, soundEnabled: next });
    if (next) {
      setTimeout(() => playDiscoveryChime(), 40);
    }
  }

  async function handleReset() {
    playClick();
    await resetToStarterSpecimens();
    setResetDone(true);
    setTimeout(() => setResetDone(false), 2000);
  }

  return (
    <div className="space-y-4">
      <div className="dex-card p-3.5">
        <h1 className="font-display font-bold text-2xl leading-none">
          Console Settings
        </h1>
        <p className="font-mono text-xs text-[#5A625E] mt-1">
          LOCAL PREFERENCES · STORED IN THIS BROWSER
        </p>
      </div>

      {/* Preferred Language */}
      <section className="dex-card p-4 space-y-3">
        <div className="flex items-center gap-2">
          <Globe className="w-4 h-4 text-[#00A896]" />
          <h2 className="font-mono text-xs font-bold uppercase tracking-wider">
            Default Vernacular Language
          </h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {SUPPORTED_LANGUAGES.map((item) => {
            const active = lang === item.code;
            return (
              <button
                key={item.code}
                type="button"
                onClick={() => updateLang(item.code)}
                className={`p-2.5 text-left border-2 border-[#1C1F1D] rounded-lg cursor-pointer transition-transform ${
                  active
                    ? "bg-[#00A896] text-[#FFFDF8] shadow-[2px_2px_0px_#1C1F1D]"
                    : "bg-[#F5F1E8] text-[#1C1F1D] hover:bg-[#EAE3D2]"
                }`}
              >
                <span className="font-mono text-[10px] font-bold uppercase block opacity-85">
                  {item.code} · {item.native}
                </span>
                <span className="font-display font-bold text-sm block">
                  {item.name}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Sound Effects */}
      <section className="dex-card p-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg border-2 border-[#1C1F1D] bg-[#EAE3D2] flex items-center justify-center shrink-0">
            {sound ? (
              <Volume2 className="w-5 h-5 text-[#1C1F1D]" />
            ) : (
              <VolumeX className="w-5 h-5 text-[#5A625E]" />
            )}
          </div>
          <div>
            <h2 className="font-display font-bold text-base">
              Retro Handheld SFX
            </h2>
            <p className="text-xs text-[#5A625E]">
              Pure Web Audio scan beeps and discovery chimes
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={toggleSound}
          className={`dex-btn px-3.5 py-1.5 text-xs font-mono uppercase cursor-pointer ${
            sound
              ? "bg-[#2E7D32] text-[#FFFDF8]"
              : "bg-[#EAE3D2] text-[#1C1F1D]"
          }`}
        >
          {sound ? "ON" : "OFF"}
        </button>
      </section>

      {/* Live AI Provider Status */}
      <section className="dex-card p-4 space-y-2">
        <div className="flex items-center gap-2">
          <Wifi className="w-4 h-4 text-[#1C1F1D]" />
          <h2 className="font-mono text-xs font-bold uppercase tracking-wider">
            Vision Scanner Status
          </h2>
        </div>

        {aiStatus?.configured ? (
          <div className="flex items-start gap-2 text-xs text-[#2E7D32] font-semibold">
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
            <span>
              Live API ready ({aiStatus.modelHint}). iNaturalist grounding active.
            </span>
          </div>
        ) : (
          <div className="space-y-2">
            <div className="flex items-start gap-2 text-xs text-[#1C1F1D]">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#E53935]" />
              <span>
                Running in Starter Mode. To enable live camera and text lookups,
                create <code className="font-mono font-bold">.env.local</code>{" "}
                with these keys:
              </span>
            </div>
            <pre className="bg-[#1C1F1D] text-[#F5F1E8] p-3 rounded-lg font-mono text-[11px] overflow-x-auto leading-relaxed">
{`VISION_API_BASE_URL=https://openrouter.ai/api/v1
VISION_API_KEY=your_api_key_here
VISION_MODEL=google/gemini-2.5-flash`}
            </pre>
          </div>
        )}
      </section>

      {/* Reset Local Vault */}
      <section className="dex-card p-4 flex items-center justify-between gap-3">
        <div>
          <h2 className="font-display font-bold text-base">
            Restore Starter Specimens
          </h2>
          <p className="text-xs text-[#5A625E]">
            Re-seeds the 5 built-in field plates into IndexedDB
          </p>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="dex-btn inline-flex items-center gap-1.5 px-3 py-2 bg-[#EAE3D2] text-[#1C1F1D] text-xs font-mono uppercase shrink-0 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          {resetDone ? "Restored" : "Reset"}
        </button>
      </section>
    </div>
  );
}
