import { getIUCNStyle, getKingdomStyle, getTagStyle } from "@/lib/tags";
import type { IUCNCode, Kingdom } from "@/types/biodex";

export function TagPill({ label }: { label: string }) {
  const style = getTagStyle(label);
  return (
    <span
      className="inline-flex items-center px-2.5 py-0.5 text-[11px] font-mono font-bold uppercase tracking-wide border-2 border-[#1C1F1D] rounded-md whitespace-nowrap"
      style={{ backgroundColor: style.bg, color: style.text }}
    >
      {label}
    </span>
  );
}

export function ThreatPill({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center px-2 py-0.5 text-[11px] font-mono font-bold border-2 border-[#1C1F1D] rounded-md bg-[#EAE3D2] text-[#1C1F1D] whitespace-nowrap">
      {label}
    </span>
  );
}

export function KingdomBadge({ kingdom }: { kingdom: Kingdom }) {
  const style = getKingdomStyle(kingdom);
  return (
    <span
      className="inline-flex items-center px-2.5 py-0.5 text-[11px] font-mono font-bold uppercase tracking-wider border-2 border-[#1C1F1D] rounded-md"
      style={{ backgroundColor: style.bg, color: style.text }}
    >
      {kingdom}
    </span>
  );
}

export function IUCNBadge({ code, label }: { code: IUCNCode; label: string }) {
  const style = getIUCNStyle(code);
  return (
    <span
      className="inline-flex items-center gap-1.5 px-2 py-0.5 text-[11px] font-mono font-bold uppercase border-2 border-[#1C1F1D] rounded-md"
      style={{ backgroundColor: style.bg, color: style.text }}
      title={`IUCN Status: ${label}`}
    >
      <span>{code}</span>
      <span className="opacity-90 hidden sm:inline">· {label}</span>
    </span>
  );
}
