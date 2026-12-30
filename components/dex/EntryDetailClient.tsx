"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, BookOpen } from "lucide-react";
import { db, deleteEntryById, ensureSeeded } from "@/lib/db";
import { getStarterById } from "@/data/starterSpecimens";
import { loadPrefs, savePrefs } from "@/lib/prefs";
import { playClick, playStamp } from "@/lib/sfx";
import type { BioDexEntry } from "@/types/biodex";
import { EntryCard } from "./EntryCard";

interface EntryDetailClientProps {
  id: string;
}

export function EntryDetailClient({ id }: EntryDetailClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const isNew = searchParams.get("new") === "1";

  const [entry, setEntry] = useState<BioDexEntry | null | undefined>(undefined);
  const [lang, setLang] = useState("en");

  useEffect(() => {
    const prefs = loadPrefs();
    setLang(prefs.preferredLanguage);

    let active = true;
    (async () => {
      await ensureSeeded();
      try {
        const stored = await db.entries.get(id);
        if (!active) return;
        if (stored) {
          setEntry(stored);
        } else {
          setEntry(getStarterById(id) ?? null);
        }
      } catch {
        if (active) setEntry(getStarterById(id) ?? null);
      }
    })();

    return () => {
      active = false;
    };
  }, [id]);

  useEffect(() => {
    if (isNew && entry) {
      const t = setTimeout(() => playStamp(), 180);
      return () => clearTimeout(t);
    }
  }, [isNew, entry]);

  function handleLangChange(nextLang: string) {
    setLang(nextLang);
    const prefs = loadPrefs();
    savePrefs({ ...prefs, preferredLanguage: nextLang });
  }

  async function handleDelete() {
    if (!entry) return;
    playClick();
    await deleteEntryById(entry.id);
    router.push("/collection");
  }

  if (entry === undefined) {
    return (
      <div className="dex-card p-8 text-center">
        <p className="font-mono text-xs font-bold uppercase text-[#5A625E]">
          Loading Specimen Record...
        </p>
      </div>
    );
  }

  if (entry === null) {
    return (
      <div className="dex-card p-8 text-center space-y-3">
        <BookOpen className="w-10 h-10 mx-auto text-[#5A625E]" />
        <h1 className="font-display font-bold text-xl">Specimen Not Found</h1>
        <p className="text-sm text-[#5A625E]">
          This entry isn&apos;t in your local BioDex vault yet.
        </p>
        <Link
          href="/collection"
          className="dex-btn inline-flex items-center gap-1.5 px-4 py-2 bg-[#00A896] text-[#FFFDF8] text-xs font-mono uppercase"
        >
          <ArrowLeft className="w-4 h-4" /> Back to My BioDex
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-3.5">
      <div className="flex items-center justify-between gap-2">
        <Link
          href="/collection"
          onClick={() => playClick()}
          className="dex-btn inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#FFFDF8] text-[#1C1F1D] text-xs font-mono uppercase"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Collection
        </Link>
        <span className="font-mono text-[10px] font-bold uppercase text-[#5A625E]">
          {entry.isStarterMock ? "Starter Field Plate" : "Saved Locally"}
        </span>
      </div>

      <EntryCard
        entry={entry}
        lang={lang}
        onLangChange={handleLangChange}
        showNewStamp={isNew}
        onDelete={handleDelete}
      />
    </div>
  );
}
