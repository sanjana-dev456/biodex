import { ArrowRight, Leaf, Bug, Sprout, Sparkles } from "lucide-react";
import type { Kingdom, RelatedStage } from "@/types/biodex";

interface LifecycleStripProps {
  mode: "lifecycle" | "relatives";
  items: RelatedStage[];
  kingdom: Kingdom;
}

export function LifecycleStrip({ mode, items, kingdom }: LifecycleStripProps) {
  const Icon =
    kingdom === "Flora" ? Leaf : kingdom === "Fungi" ? Sprout : Bug;

  return (
    <section className="dex-card dex-slate-stripes p-3.5 text-[#FFFDF8]">
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-[#F4A261]" />
          <h3 className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#F4A261]">
            {mode === "lifecycle" ? "Life Cycle Chain" : "Close Relatives"}
          </h3>
        </div>
        <span className="font-mono text-[10px] uppercase px-1.5 py-0.5 border border-[#FFFDF8]/40 rounded text-[#EAE3D2]">
          {items.length} Stages
        </span>
      </div>

      <div className="flex items-stretch justify-between gap-1.5 overflow-x-auto no-scrollbar pb-1">
        {items.slice(0, 3).map((item, idx) => {
          const isHighlight =
            item.stageLabel.toLowerCase().includes("current") ||
            (mode === "lifecycle" && idx === items.length - 1);

          return (
            <div key={`${item.name}-${idx}`} className="flex items-center flex-1 min-w-0">
              <div className="flex flex-col items-center text-center flex-1 min-w-[78px] px-1">
                <div
                  className={`w-12 h-12 rounded-full border-2 flex items-center justify-center mb-1.5 shrink-0 ${
                    isHighlight
                      ? "bg-[#00A896] border-[#FFFDF8] text-[#FFFDF8]"
                      : "bg-[#F5F1E8] border-[#1C1F1D] text-[#1C1F1D]"
                  }`}
                >
                  {mode === "lifecycle" ? (
                    <span className="font-mono font-bold text-sm">
                      0{idx + 1}
                    </span>
                  ) : (
                    <Icon className="w-5 h-5" />
                  )}
                </div>

                <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-[#F4A261]">
                  {item.stageLabel}
                </span>
                <span className="text-xs font-display font-bold text-[#FFFDF8] leading-tight mt-0.5 line-clamp-1">
                  {item.name}
                </span>
                <span className="text-[10px] text-[#EAE3D2] leading-snug mt-0.5 line-clamp-2">
                  {item.note}
                </span>
              </div>

              {idx < items.length - 1 && (
                <ArrowRight className="w-4 h-4 text-[#F4A261] shrink-0 mx-0.5" />
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
