"use client";

import { SUPPORTED_LANGUAGES } from "@/types/biodex";
import { playClick } from "@/lib/sfx";

interface LanguageSwitcherProps {
  value: string;
  onChange: (langCode: string) => void;
  availableCodes?: string[];
}

export function LanguageSwitcher({
  value,
  onChange,
  availableCodes,
}: LanguageSwitcherProps) {
  const langs = availableCodes
    ? SUPPORTED_LANGUAGES.filter((l) => availableCodes.includes(l.code))
    : SUPPORTED_LANGUAGES;

  const displayLangs = langs.length > 0 ? langs : SUPPORTED_LANGUAGES;

  return (
    <div
      className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1"
      role="group"
      aria-label="Language switcher"
    >
      {displayLangs.map((lang) => {
        const active = value === lang.code;
        return (
          <button
            key={lang.code}
            type="button"
            onClick={() => {
              playClick();
              onChange(lang.code);
            }}
            className={`px-2.5 py-1 text-[11px] font-mono font-bold uppercase border-2 border-[#1C1F1D] rounded-md whitespace-nowrap transition-transform cursor-pointer ${
              active
                ? "bg-[#00A896] text-[#FFFDF8] shadow-[2px_2px_0px_#1C1F1D]"
                : "bg-[#FFFDF8] text-[#1C1F1D] hover:bg-[#EAE3D2]"
            }`}
            title={lang.name}
          >
            {lang.code.toUpperCase()}
            {lang.code !== "en" && lang.code !== "es" && lang.code !== "fr"
              ? ` ${lang.native}`
              : ""}
          </button>
        );
      })}
    </div>
  );
}
