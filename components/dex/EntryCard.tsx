"use client";

import { useState } from "react";
import {
  AlertTriangle,
  Share2,
  Trash2,
  Check,
  MapPin,
  Globe,
  BookA,
} from "lucide-react";
import type { BioDexEntry } from "@/types/biodex";
import { formatDexNumber } from "@/lib/tags";
import { playClick } from "@/lib/sfx";
import { SpecimenFrame } from "./SpecimenFrame";
import { SegmentedStatBar } from "./SegmentedStatBar";
import { IUCNBadge, TagPill, ThreatPill } from "./TagPill";
import { LifecycleStrip } from "./LifecycleStrip";
import { LanguageSwitcher } from "./LanguageSwitcher";

interface EntryCardProps {
  entry: BioDexEntry;
  lang: string;
  onLangChange: (code: string) => void;
  showNewStamp?: boolean;
  onDelete?: () => void;
}

const STAT_META: Array<{
  key: keyof BioDexEntry["stats"];
  label: string;
  isDanger?: boolean;
}> = [
  { key: "size", label: "Size" },
  { key: "speed", label: "Speed" },
  { key: "defense", label: "Defense" },
  { key: "danger", label: "Danger", isDanger: true },
  { key: "lifespan", label: "Lifespan" },
  { key: "rarity", label: "Rarity" },
];

export function EntryCard({
  entry,
  lang,
  onLangChange,
  showNewStamp = false,
  onDelete,
}: EntryCardProps) {
  const [copied, setCopied] = useState(false);

  const activeTranslation =
    entry.translations.find((t) => t.langCode === lang) ??
    entry.translations.find((t) => t.langCode === "en") ??
    entry.translations[0];

  const showSafetyBanner =
    Boolean(entry.safetyWarning) ||
    entry.stats.danger >= 50 ||
    entry.kingdom === "Fungi";

  const warningText =
    entry.safetyWarning ??
    "Educational tool only — never eat wild flora/fungi or handle wildlife based on app ID.";

  async function handleShare() {
    playClick();
    const lines = [
      `BioDex ${formatDexNumber(entry.dexNumber)} — ${entry.commonName} (${entry.scientificName})`,
      `${entry.kingdom} · ${entry.category} · IUCN ${entry.conservationStatus.code}`,
      `Local (${activeTranslation?.langName ?? "EN"}): ${activeTranslation?.localName ?? entry.commonName}`,
      entry.fieldNotes[0]?.text ?? "",
    ];
    try {
      await navigator.clipboard.writeText(lines.filter(Boolean).join("\n"));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked
    }
  }

  return (
    <article className="space-y-4">
      {/* Header Bezel Card */}
      <div className="dex-card p-3.5 sm:p-4 bg-[#FFFDF8]">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#1C1F1D] text-[#F5F1E8] rounded">
                {formatDexNumber(entry.dexNumber)}
              </span>
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#5A625E]">
                {activeTranslation?.categoryLocal && lang !== "en"
                  ? activeTranslation.categoryLocal
                  : entry.category}
              </span>
            </div>
            <h1 className="font-display font-bold text-2xl sm:text-3xl leading-tight text-[#1C1F1D]">
              {entry.commonName}
            </h1>
            {activeTranslation && activeTranslation.langCode !== "en" && (
              <p className="font-display font-semibold text-base text-[#00A896] mt-0.5">
                {activeTranslation.localName}
                {activeTranslation.romanization && (
                  <span className="font-mono text-xs text-[#5A625E] ml-2">
                    ({activeTranslation.romanization})
                  </span>
                )}
              </p>
            )}
            <p className="font-mono italic text-xs sm:text-sm text-[#5A625E] mt-1">
              {entry.scientificName} · Family {entry.taxonomy.family}
            </p>
          </div>

          <div className="flex flex-col items-end gap-2 shrink-0">
            <IUCNBadge
              code={entry.conservationStatus.code}
              label={entry.conservationStatus.label}
            />
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleShare}
                className="dex-btn inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-mono uppercase bg-[#EAE3D2] text-[#1C1F1D] cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#2E7D32]" /> Copied
                  </>
                ) : (
                  <>
                    <Share2 className="w-3.5 h-3.5" /> Share
                  </>
                )}
              </button>
              {onDelete && (
                <button
                  type="button"
                  onClick={onDelete}
                  aria-label="Delete entry"
                  className="dex-btn inline-flex items-center justify-center p-1.5 bg-[#FFFDF8] text-[#E53935] cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Live Language Switcher Pill Bar */}
        <div className="mt-3 pt-2.5 border-t-2 border-dashed border-[#1C1F1D]/20">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-mono text-[10px] font-bold uppercase text-[#5A625E] shrink-0">
              Lang:
            </span>
            <LanguageSwitcher
              value={lang}
              onChange={onLangChange}
              availableCodes={entry.translations.map((t) => t.langCode)}
            />
          </div>
        </div>
      </div>

      {/* Safety Banner */}
      {showSafetyBanner && (
        <div
          role="alert"
          className="dex-card-sm bg-[#F4A261] p-3 flex items-start gap-2.5 text-[#1C1F1D]"
        >
          <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5 text-[#1C1F1D]" />
          <p className="text-xs sm:text-sm font-semibold leading-snug">
            {warningText}
          </p>
        </div>
      )}

      {/* 2-Column Desktop / Stacked Mobile Body */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
        {/* Left column: Photo Frame + Trait Stats */}
        <div className="space-y-4">
          <SpecimenFrame entry={entry} showNewStamp={showNewStamp} />

          <section className="dex-card p-3.5 sm:p-4">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#1C1F1D]">
                Trait Profile
              </h2>
              <span className="font-mono text-[10px] text-[#5A625E] uppercase">
                Index 0–100
              </span>
            </div>
            <div className="space-y-2.5">
              {STAT_META.map((meta, idx) => (
                <SegmentedStatBar
                  key={meta.key}
                  label={meta.label}
                  value={entry.stats[meta.key]}
                  isDanger={meta.isDanger}
                  index={idx}
                />
              ))}
            </div>
          </section>
        </div>

        {/* Right column: Quick Specs + Tags + Field Notes */}
        <div className="space-y-4">
          <section className="dex-card overflow-hidden">
            <div className="bg-[#EAE3D2] px-3.5 py-2 border-b-2 border-[#1C1F1D] flex items-center justify-between">
              <h2 className="font-mono text-[11px] font-bold uppercase tracking-wider">
                Quick Specs
              </h2>
              <span className="font-mono text-[10px] font-bold text-[#5A625E]">
                {entry.taxonomy.order}
              </span>
            </div>
            <div className="grid grid-cols-3 divide-x-2 divide-[#1C1F1D] text-center">
              <div className="p-2.5">
                <p className="font-mono text-[9px] uppercase text-[#5A625E] font-bold">
                  Height / Len
                </p>
                <p className="font-mono text-xs font-bold mt-1 leading-tight">
                  {entry.measurements.heightOrLength}
                </p>
              </div>
              <div className="p-2.5">
                <p className="font-mono text-[9px] uppercase text-[#5A625E] font-bold">
                  Mass / Spread
                </p>
                <p className="font-mono text-xs font-bold mt-1 leading-tight">
                  {entry.measurements.weightOrSpread}
                </p>
              </div>
              <div className="p-2.5">
                <p className="font-mono text-[9px] uppercase text-[#5A625E] font-bold">
                  Lifespan
                </p>
                <p className="font-mono text-xs font-bold mt-1 leading-tight">
                  {entry.measurements.lifespan}
                </p>
              </div>
            </div>
          </section>

          <section className="dex-card p-3.5 space-y-3">
            <div>
              <h2 className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#5A625E] mb-1.5">
                Ecological Tags
              </h2>
              <div className="flex flex-wrap gap-1.5">
                {entry.tags.map((tag) => (
                  <TagPill key={tag} label={tag} />
                ))}
              </div>
            </div>
            <div className="pt-2.5 border-t-2 border-dashed border-[#1C1F1D]/20">
              <h2 className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#5A625E] mb-1.5">
                Threats &amp; Predators
              </h2>
              <div className="flex flex-wrap gap-1.5">
                {entry.threats.map((threat) => (
                  <ThreatPill key={threat} label={threat} />
                ))}
              </div>
            </div>
          </section>

          <section className="dex-card overflow-hidden">
            <div className="bg-[#EAE3D2] px-3.5 py-2 border-b-2 border-[#1C1F1D]">
              <h2 className="font-mono text-[11px] font-bold uppercase tracking-wider">
                Field Notes
              </h2>
            </div>
            <div className="divide-y-2 divide-[#EAE3D2]">
              {entry.fieldNotes.map((note, idx) => (
                <div key={`${note.label}-${idx}`} className="p-3.5">
                  <span className="inline-block font-mono text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-[#EAE3D2] border border-[#1C1F1D] mb-1.5">
                    {note.label}
                  </span>
                  <p className="text-sm leading-snug text-[#1C1F1D]">
                    {note.text}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* Evolution / Life-Cycle Strip */}
      <LifecycleStrip
        mode={entry.evolutionOrRelatives.mode}
        items={entry.evolutionOrRelatives.items}
        kingdom={entry.kingdom}
      />

      {/* Habitats + Translations & Name Origin */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <section className="dex-card overflow-hidden">
          <div className="bg-[#EAE3D2] px-3.5 py-2 border-b-2 border-[#1C1F1D] flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5" />
            <h2 className="font-mono text-[11px] font-bold uppercase tracking-wider">
              Where to Find
            </h2>
          </div>
          <div className="divide-y-2 divide-[#EAE3D2]">
            {entry.habitats.map((hab, idx) => (
              <div key={`${hab.region}-${idx}`} className="p-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display font-bold text-sm">
                    {hab.region}
                  </span>
                  <span className="font-mono text-[10px] uppercase text-[#00A896] font-bold">
                    {hab.biome}
                  </span>
                </div>
                <p className="text-xs text-[#5A625E] mt-0.5">
                  {hab.seasonOrNotes}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="dex-card overflow-hidden">
          <div className="bg-[#EAE3D2] px-3.5 py-2 border-b-2 border-[#1C1F1D] flex items-center gap-1.5">
            <Globe className="w-3.5 h-3.5" />
            <h2 className="font-mono text-[11px] font-bold uppercase tracking-wider">
              Other Languages
            </h2>
          </div>
          <div className="divide-y-2 divide-[#EAE3D2]">
            {entry.translations.map((tr) => {
              const active = tr.langCode === lang;
              return (
                <button
                  key={tr.langCode}
                  type="button"
                  onClick={() => {
                    playClick();
                    onLangChange(tr.langCode);
                  }}
                  className={`w-full text-left px-3 py-2 flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                    active ? "bg-[#00A896]/15" : "hover:bg-[#F5F1E8]"
                  }`}
                >
                  <span className="font-mono text-[11px] font-bold uppercase text-[#5A625E] shrink-0 w-20">
                    {tr.langName}
                  </span>
                  <div className="text-right min-w-0">
                    <span className="text-sm font-semibold text-[#1C1F1D] block truncate">
                      {tr.localName}
                    </span>
                    {tr.romanization && (
                      <span className="font-mono text-[10px] text-[#5A625E] block truncate">
                        {tr.romanization}
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </div>

      {/* Name Origin */}
      <section className="dex-card overflow-hidden">
        <div className="bg-[#EAE3D2] px-3.5 py-2 border-b-2 border-[#1C1F1D] flex items-center gap-1.5">
          <BookA className="w-3.5 h-3.5" />
          <h2 className="font-mono text-[11px] font-bold uppercase tracking-wider">
            Name Origin
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 divide-y-2 sm:divide-y-0 sm:divide-x-2 divide-[#EAE3D2]">
          {entry.nameOrigin.map((part, idx) => (
            <div key={`${part.part}-${idx}`} className="p-3.5">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-mono font-bold italic text-sm text-[#1C1F1D]">
                  {part.part}
                </span>
                <span className="font-mono text-[10px] uppercase px-1.5 py-0.5 border border-[#1C1F1D] rounded bg-[#EAE3D2] text-[#5A625E]">
                  {part.originLanguage}
                </span>
              </div>
              <p className="text-xs text-[#1C1F1D] mt-1">
                &ldquo;{part.meaning}&rdquo;
              </p>
            </div>
          ))}
        </div>
      </section>
    </article>
  );
}
