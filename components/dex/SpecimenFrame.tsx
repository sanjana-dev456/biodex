"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Camera, BookOpen, Leaf, Bug, Sprout } from "lucide-react";
import type { BioDexEntry } from "@/types/biodex";
import { KingdomBadge } from "./TagPill";
import { playClick } from "@/lib/sfx";

interface SpecimenFrameProps {
  entry: BioDexEntry;
  showNewStamp?: boolean;
}

export function SpecimenFrame({
  entry,
  showNewStamp = false,
}: SpecimenFrameProps) {
  const hasUserPhoto = Boolean(entry.images.userPhotoDataUrl);
  const hasRefPhoto = Boolean(entry.images.referenceUrl);

  const [mode, setMode] = useState<"user" | "reference">(
    hasUserPhoto ? "user" : "reference"
  );

  const activeSrc =
    mode === "user" && hasUserPhoto
      ? entry.images.userPhotoDataUrl
      : entry.images.referenceUrl ?? entry.images.userPhotoDataUrl;

  const isSvgPlate = activeSrc?.endsWith(".svg");

  const FallbackIcon =
    entry.kingdom === "Flora"
      ? Leaf
      : entry.kingdom === "Fungi"
      ? Sprout
      : Bug;

  return (
    <div className="dex-card overflow-hidden">
      {/* Inner specimen viewport */}
      <div className="relative dex-dot-grid aspect-[4/3] w-full flex items-center justify-center p-4 overflow-hidden border-b-2 border-[#1C1F1D]">
        {/* Top corners metadata */}
        <div className="absolute top-2.5 left-2.5 z-10 flex items-center gap-1.5">
          <KingdomBadge kingdom={entry.kingdom} />
        </div>

        <div className="absolute top-2.5 right-2.5 z-10">
          <span className="inline-flex items-center px-2 py-0.5 text-[10px] font-mono font-bold uppercase border-2 border-[#1C1F1D] rounded bg-[#FFFDF8] text-[#1C1F1D]">
            {Math.round(entry.confidence * 100)}% MATCH
          </span>
        </div>

        {/* Main specimen visual */}
        {activeSrc ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={activeSrc}
            alt={`${entry.commonName} (${entry.scientificName})`}
            className={`w-full h-full ${
              isSvgPlate ? "object-contain p-1" : "object-cover rounded-lg border-2 border-[#1C1F1D]"
            }`}
          />
        ) : (
          <div className="flex flex-col items-center gap-2 text-[#5A625E]">
            <FallbackIcon className="w-16 h-16 stroke-[1.75]" />
            <span className="font-mono text-xs uppercase font-bold">
              Field Sketch Pending
            </span>
          </div>
        )}

        {/* Tilted NEW ENTRY! spring stamp */}
        {showNewStamp && (
          <motion.div
            initial={{ scale: 2.3, rotate: -22, opacity: 0 }}
            animate={{ scale: 1, rotate: -8, opacity: 1 }}
            transition={{ type: "spring", stiffness: 380, damping: 18 }}
            className="absolute bottom-3 right-3 z-20 pointer-events-none select-none"
          >
            <div className="border-[3px] border-[#E53935] bg-[#FFFDF8] px-2.5 py-1 rounded-md shadow-[2px_2px_0px_#1C1F1D]">
              <span className="font-display font-bold text-xs tracking-wider text-[#E53935] uppercase">
                NEW ENTRY!
              </span>
            </div>
          </motion.div>
        )}
      </div>

      {/* Bottom strip: toggle photo & attribution */}
      <div className="bg-[#EAE3D2] px-3 py-2 flex items-center justify-between gap-2 min-h-[38px]">
        {hasUserPhoto && hasRefPhoto ? (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                playClick();
                setMode("user");
              }}
              className={`inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-mono font-bold uppercase border-2 border-[#1C1F1D] rounded cursor-pointer ${
                mode === "user"
                  ? "bg-[#E53935] text-[#FFFDF8]"
                  : "bg-[#FFFDF8] text-[#1C1F1D]"
              }`}
            >
              <Camera className="w-3 h-3" /> Snap
            </button>
            <button
              type="button"
              onClick={() => {
                playClick();
                setMode("reference");
              }}
              className={`inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-mono font-bold uppercase border-2 border-[#1C1F1D] rounded cursor-pointer ${
                mode === "reference"
                  ? "bg-[#00A896] text-[#FFFDF8]"
                  : "bg-[#FFFDF8] text-[#1C1F1D]"
              }`}
            >
              <BookOpen className="w-3 h-3" /> Ref
            </button>
          </div>
        ) : (
          <span className="text-[10px] font-mono font-bold uppercase text-[#5A625E]">
            {entry.isStarterMock
              ? "Starter Specimen"
              : hasUserPhoto
              ? "Field Snap"
              : "Reference Plate"}
          </span>
        )}

        <span className="text-[10px] font-mono text-[#5A625E] truncate max-w-[180px] text-right">
          {mode === "reference" && entry.images.attribution
            ? entry.images.attribution
            : entry.taxonomy.family}
        </span>
      </div>
    </div>
  );
}
