import Dexie, { type Table } from "dexie";
import type { BioDexEntry } from "@/types/biodex";
import { STARTER_SPECIMENS } from "@/data/starterSpecimens";

export class BioDexDatabase extends Dexie {
  entries!: Table<BioDexEntry, string>;

  constructor() {
    super("BioDexDB");
    this.version(1).stores({
      entries: "id, dexNumber, kingdom, discoveredAt, commonName",
    });
  }
}

export const db = new BioDexDatabase();

let seedPromise: Promise<void> | null = null;

export async function ensureSeeded(): Promise<void> {
  if (typeof window === "undefined") return;
  if (!seedPromise) {
    seedPromise = (async () => {
      try {
        const count = await db.entries.count();
        if (count === 0) {
          await db.entries.bulkPut(STARTER_SPECIMENS);
        }
      } catch {
        // Ignore IndexedDB restricted mode errors
      }
    })();
  }
  return seedPromise;
}

export async function saveDiscoveredEntry(
  entryData: Omit<BioDexEntry, "dexNumber" | "discoveredAt">
): Promise<{ entry: BioDexEntry; isNew: boolean }> {
  await ensureSeeded();
  const existing = await db.entries.get(entryData.id);
  if (existing) {
    const merged: BioDexEntry = {
      ...existing,
      ...entryData,
      dexNumber: existing.dexNumber,
      discoveredAt: existing.discoveredAt,
      images: {
        userPhotoDataUrl:
          entryData.images.userPhotoDataUrl ?? existing.images.userPhotoDataUrl,
        referenceUrl:
          entryData.images.referenceUrl ?? existing.images.referenceUrl,
        attribution:
          entryData.images.attribution ?? existing.images.attribution,
      },
      isStarterMock: false,
    };
    await db.entries.put(merged);
    return { entry: merged, isNew: false };
  }

  const all = await db.entries.toArray();
  const maxDex = all.reduce((acc, item) => Math.max(acc, item.dexNumber), 0);
  const saved: BioDexEntry = {
    ...entryData,
    dexNumber: maxDex + 1,
    discoveredAt: new Date().toISOString(),
    isStarterMock: false,
  };
  await db.entries.put(saved);
  return { entry: saved, isNew: true };
}

export async function deleteEntryById(id: string): Promise<void> {
  await db.entries.delete(id);
}

export async function resetToStarterSpecimens(): Promise<void> {
  await db.entries.clear();
  await db.entries.bulkPut(STARTER_SPECIMENS);
}
