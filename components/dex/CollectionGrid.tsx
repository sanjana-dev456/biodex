"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useLiveQuery } from "dexie-react-hooks";
import { Search, Plus, AlertTriangle } from "lucide-react";
import { db, ensureSeeded } from "@/lib/db";
import { STARTER_SPECIMENS } from "@/data/starterSpecimens";
import { formatDexNumber } from "@/lib/tags";
import { loadPrefs } from "@/lib/prefs";
import { playClick } from "@/lib/sfx";
import type { Kingdom } from "@/types/biodex";
import { IUCNBadge, KingdomBadge } from "./TagPill";

const FILTERS: Array<"All" | Kingdom> = ["All", "Fauna", "Flora", "Fungi"];

export function CollectionGrid() {
  const [filter, setFilter] = useState<"All" | Kingdom>("All");
  const [search, setSearch] = useState("");
  const [lang, setLang] = useState("en");

  useEffect(() => {
    void ensureSeeded();
    setLang(loadPrefs().preferredLanguage);
  }, []);

  const dbEntries = useLiveQuery(
    () => db.entries.orderBy("dexNumber").toArray(),
    []
  );

  const entries = dbEntries && dbEntries.length > 0 ? dbEntries : STARTER_SPECIMENS;

  const filtered = entries.filter((entry) => {
    if (filter !== "All" && entry.kingdom !== filter) return false;
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      entry.commonName.toLowerCase().includes(q) ||
      entry.scientificName.toLowerCase().includes(q) ||
      entry.tags.some((t) => t.toLowerCase().includes(q))
    );
  });

  return (
    <div className="space-y-4">
      {/* Header Counter */}
      <div className="dex-card p-3.5 flex items-center justify-between gap-3">
        <div>
          <h1 className="font-display font-bold text-2xl leading-none">
            My BioDex
          </h1>
          <p className="font-mono text-xs text-[#5A625E] mt-1">
            {String(entries.length).padStart(2, "0")} LOGGED · OFFLINE VAULT
          </p>
        </div>

        <Link
          href="/"
          onClick={() => playClick()}
          className="dex-btn inline-flex items-center gap-1.5 px-3 py-2 bg-[#E53935] text-[#FFFDF8] text-xs font-mono uppercase shrink-0"
        >
          <Plus className="w-4 h-4" /> Scan New
        </Link>
      </div>

      {/* Filter & Search Bar */}
      <div className="dex-card p-3 space-y-2.5">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {FILTERS.map((tab) => {
            const active = filter === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => {
                  playClick();
                  setFilter(tab);
                }}
                className={`px-3 py-1.5 text-xs font-mono font-bold uppercase border-2 border-[#1C1F1D] rounded-lg whitespace-nowrap cursor-pointer ${
                  active
                    ? "bg-[#00A896] text-[#FFFDF8] shadow-[2px_2px_0px_#1C1F1D]"
                    : "bg-[#F5F1E8] text-[#1C1F1D] hover:bg-[#EAE3D2]"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-[#5A625E] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search common name, Latin name, or tag..."
            className="w-full h-9 pl-9 pr-3 bg-[#F5F1E8] border-2 border-[#1C1F1D] rounded-lg text-sm focus:outline-none focus:bg-[#FFFDF8]"
          />
        </div>
      </div>

      {/* Specimen Grid */}
      {filtered.length === 0 ? (
        <div className="dex-card p-8 text-center space-y-2">
          <p className="font-display font-bold text-lg">No matching entries</p>
          <p className="text-xs text-[#5A625E]">
            Try another kingdom filter or scan a new {filter === "All" ? "organism" : filter.toLowerCase()}!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {filtered.map((entry) => {
            const imgSrc =
              entry.images.userPhotoDataUrl ?? entry.images.referenceUrl;
            const localTr =
              lang !== "en"
                ? entry.translations.find((t) => t.langCode === lang)
                : undefined;

            return (
              <Link
                key={entry.id}
                href={`/dex/${entry.id}`}
                onClick={() => playClick()}
                className="dex-card overflow-hidden flex flex-col transition-transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <div className="relative dex-dot-grid aspect-[4/3] w-full flex items-center justify-center p-3 border-b-2 border-[#1C1F1D]">
                  <span className="absolute top-2 left-2 font-mono text-[10px] font-bold px-1.5 py-0.5 bg-[#1C1F1D] text-[#F5F1E8] rounded">
                    {formatDexNumber(entry.dexNumber)}
                  </span>

                  <div className="absolute top-2 right-2">
                    <IUCNBadge
                      code={entry.conservationStatus.code}
                      label={entry.conservationStatus.label}
                    />
                  </div>

                  {entry.stats.danger >= 50 && (
                    <span
                      className="absolute bottom-2 right-2 w-6 h-6 rounded-md bg-[#F4A261] border-2 border-[#1C1F1D] flex items-center justify-center"
                      title="Safety warning"
                    >
                      <AlertTriangle className="w-3.5 h-3.5 text-[#1C1F1D]" />
                    </span>
                  )}

                  {imgSrc && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={imgSrc}
                      alt={entry.commonName}
                      className={`w-full h-full ${
                        imgSrc.endsWith(".svg")
                          ? "object-contain p-1"
                          : "object-cover rounded border-2 border-[#1C1F1D]"
                      }`}
                    />
                  )}
                </div>

                <div className="p-3 bg-[#FFFDF8] flex-1 flex flex-col justify-between gap-2">
                  <div>
                    <h2 className="font-display font-bold text-base leading-tight text-[#1C1F1D]">
                      {entry.commonName}
                    </h2>
                    {localTr && (
                      <p className="text-xs font-semibold text-[#00A896] truncate mt-0.5">
                        {localTr.localName}
                      </p>
                    )}
                    <p className="font-mono italic text-[11px] text-[#5A625E] truncate mt-0.5">
                      {entry.scientificName}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-2 border-t-2 border-dashed border-[#EAE3D2]">
                    <KingdomBadge kingdom={entry.kingdom} />
                    <span className="font-mono text-[10px] font-bold uppercase text-[#5A625E]">
                      {entry.isStarterMock ? "Starter" : "Logged"}
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
