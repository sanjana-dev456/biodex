"use client";

import { motion } from "framer-motion";

interface SegmentedStatBarProps {
  label: string;
  value: number;
  isDanger?: boolean;
  index?: number;
}

const TOTAL_SEGMENTS = 10;

function getFillColor(value: number, isDanger: boolean): string {
  if (isDanger) {
    if (value >= 70) return "#E53935";
    if (value >= 40) return "#F4A261";
    return "#2E7D32";
  }
  if (value >= 71) return "#2E7D32";
  if (value >= 36) return "#00A896";
  return "#F4A261";
}

export function SegmentedStatBar({
  label,
  value,
  isDanger = false,
  index = 0,
}: SegmentedStatBarProps) {
  const clamped = Math.max(0, Math.min(100, Math.round(value)));
  const fullSegments = Math.floor(clamped / 10);
  const remainder = clamped % 10;
  const fillColor = getFillColor(clamped, isDanger);

  return (
    <div className="grid grid-cols-[78px_1fr_32px] items-center gap-2.5">
      <span className="text-[11px] font-mono font-bold uppercase tracking-wide text-[#5A625E] truncate">
        {label}
      </span>

      <div
        className="grid grid-cols-10 gap-1"
        role="meter"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={clamped}
      >
        {Array.from({ length: TOTAL_SEGMENTS }).map((_, segIdx) => {
          const isFull = segIdx < fullSegments;
          const isPartial = segIdx === fullSegments && remainder >= 4;
          const isLit = isFull || isPartial;

          return (
            <div
              key={segIdx}
              className="h-3.5 rounded-[3px] border-2 border-[#1C1F1D] bg-[#EAE3D2] overflow-hidden relative"
            >
              {isLit && (
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{
                    duration: 0.16,
                    delay: index * 0.06 + segIdx * 0.032,
                    ease: "easeOut",
                  }}
                  style={{
                    backgroundColor: fillColor,
                    opacity: isPartial ? 0.65 : 1,
                    transformOrigin: "left center",
                  }}
                  className="absolute inset-0"
                />
              )}
            </div>
          );
        })}
      </div>

      <span className="text-xs font-mono font-bold text-right text-[#1C1F1D] tabular-nums">
        {clamped}
      </span>
    </div>
  );
}
