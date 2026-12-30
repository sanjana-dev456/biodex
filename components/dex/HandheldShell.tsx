"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ScanLine, BookMarked, SlidersHorizontal, Volume2, VolumeX } from "lucide-react";
import { loadPrefs, savePrefs } from "@/lib/prefs";
import { playClick } from "@/lib/sfx";

interface HandheldShellProps {
  children: React.ReactNode;
}

const NAV_ITEMS = [
  { href: "/", label: "Scan", icon: ScanLine },
  { href: "/collection", label: "My BioDex", icon: BookMarked },
  { href: "/settings", label: "Settings", icon: SlidersHorizontal },
] as const;

export function HandheldShell({ children }: HandheldShellProps) {
  const pathname = usePathname();
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [preferredLanguage, setPreferredLanguage] = useState("en");

  useEffect(() => {
    const prefs = loadPrefs();
    setSoundEnabled(prefs.soundEnabled);
    setPreferredLanguage(prefs.preferredLanguage);
  }, [pathname]);

  function toggleSound() {
    const current = loadPrefs();
    const next = { ...current, soundEnabled: !current.soundEnabled };
    savePrefs(next);
    setSoundEnabled(next.soundEnabled);
    if (next.soundEnabled) {
      playClick();
    }
  }

  function isActive(href: string): boolean {
    if (href === "/") return pathname === "/";
    if (href === "/collection") {
      return pathname.startsWith("/collection") || pathname.startsWith("/dex/");
    }
    return pathname.startsWith(href);
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Handheld Crimson Top Bezel */}
      <header className="sticky top-0 z-40 bg-[#E53935] border-b-[3px] border-[#1C1F1D]">
        <div className="max-w-4xl mx-auto px-3 sm:px-5 h-14 flex items-center justify-between gap-2">
          <Link
            href="/"
            onClick={() => playClick()}
            className="flex items-center gap-2.5 shrink-0"
          >
            {/* Glowing teal sensor lens */}
            <div className="w-8 h-8 rounded-full bg-[#00A896] border-[3px] border-[#1C1F1D] shadow-[inset_0_-2px_0_#00695C] relative flex items-center justify-center">
              <div className="w-2.5 h-2.5 rounded-full bg-[#B2DFDB] -translate-x-1 -translate-y-1 dex-led-pulse" />
            </div>

            {/* 3 status LED dots */}
            <div className="flex items-center gap-1" aria-hidden="true">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FF8A80] border-[1.5px] border-[#1C1F1D]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#F4A261] border-[1.5px] border-[#1C1F1D]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#66BB6A] border-[1.5px] border-[#1C1F1D]" />
            </div>

            <span className="font-display font-bold text-lg tracking-wider text-[#FFFDF8] ml-1">
              BIODEX
            </span>
          </Link>

          {/* Desktop inline navigation */}
          <nav
            className="hidden md:flex items-center gap-2"
            aria-label="Primary navigation"
          >
            {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
              const active = isActive(href);
              return (
                <Link
                  key={href}
                  href={href}
                  onClick={() => playClick()}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono font-bold uppercase border-2 border-[#1C1F1D] rounded-lg transition-transform ${
                    active
                      ? "bg-[#FFFDF8] text-[#1C1F1D] shadow-[2px_2px_0px_#1C1F1D]"
                      : "bg-[#B71C1C] text-[#FFFDF8] hover:bg-[#C62828]"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {label}
                </Link>
              );
            })}
          </nav>

          {/* Right quick toggles */}
          <div className="flex items-center gap-1.5">
            <Link
              href="/settings"
              onClick={() => playClick()}
              className="px-2 py-1 text-[11px] font-mono font-bold uppercase border-2 border-[#1C1F1D] rounded-md bg-[#FFFDF8] text-[#1C1F1D] hover:bg-[#EAE3D2]"
              title="Preferred language"
            >
              {preferredLanguage.toUpperCase()}
            </Link>
            <button
              type="button"
              onClick={toggleSound}
              aria-label={soundEnabled ? "Mute sound effects" : "Unmute sound effects"}
              className="w-8 h-8 flex items-center justify-center border-2 border-[#1C1F1D] rounded-md bg-[#FFFDF8] text-[#1C1F1D] hover:bg-[#EAE3D2] cursor-pointer"
            >
              {soundEnabled ? (
                <Volume2 className="w-4 h-4" />
              ) : (
                <VolumeX className="w-4 h-4 text-[#5A625E]" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main workspace */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-3 sm:px-5 pt-4 pb-24 md:pb-10">
        {children}
      </main>

      {/* Mobile thumb-friendly bottom navigation (h-16) */}
      <nav
        className="md:hidden fixed bottom-0 inset-x-0 z-40 h-16 bg-[#FFFDF8] border-t-[3px] border-[#1C1F1D] grid grid-cols-3"
        aria-label="Mobile navigation"
      >
        {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
          const active = isActive(href);
          return (
            <Link
              key={href}
              href={href}
              onClick={() => playClick()}
              className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-mono font-bold uppercase border-r-2 last:border-r-0 border-[#1C1F1D] transition-colors ${
                active
                  ? "bg-[#F4A261] text-[#1C1F1D]"
                  : "bg-[#FFFDF8] text-[#5A625E]"
              }`}
            >
              <Icon className="w-5 h-5 stroke-[2.2]" />
              <span>{label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
