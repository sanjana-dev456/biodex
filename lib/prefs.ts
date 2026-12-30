import type { UserPrefs } from "@/types/biodex";

const PREFS_KEY = "biodex_prefs_v1";

export const DEFAULT_PREFS: UserPrefs = {
  preferredLanguage: "en",
  soundEnabled: true,
};

export function loadPrefs(): UserPrefs {
  if (typeof window === "undefined") return DEFAULT_PREFS;
  try {
    const raw = window.localStorage.getItem(PREFS_KEY);
    if (!raw) return DEFAULT_PREFS;
    const parsed = JSON.parse(raw) as Partial<UserPrefs>;
    return {
      preferredLanguage:
        typeof parsed.preferredLanguage === "string"
          ? parsed.preferredLanguage
          : DEFAULT_PREFS.preferredLanguage,
      soundEnabled:
        typeof parsed.soundEnabled === "boolean"
          ? parsed.soundEnabled
          : DEFAULT_PREFS.soundEnabled,
    };
  } catch {
    return DEFAULT_PREFS;
  }
}

export function savePrefs(next: UserPrefs): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(PREFS_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}
