"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Camera,
  Upload,
  Search,
  Sparkles,
  AlertCircle,
  Video,
  VideoOff,
  ArrowRight,
  Info,
} from "lucide-react";
import { STARTER_SPECIMENS } from "@/data/starterSpecimens";
import { compressDataUrl, compressImageFile } from "@/lib/imageCompress";
import { ensureSeeded, saveDiscoveredEntry } from "@/lib/db";
import { loadPrefs } from "@/lib/prefs";
import {
  playClick,
  playDiscoveryChime,
  playErrorBuzz,
  playScanBeep,
} from "@/lib/sfx";
import {
  DEFAULT_PREFERRED_LANGUAGES,
  type IdentifyResponse,
} from "@/types/biodex";
import { formatDexNumber } from "@/lib/tags";

const SCAN_MESSAGES = [
  "Analyzing morphology...",
  "Checking taxonomy...",
  "Cross-checking iNaturalist...",
  "Translating vernacular names...",
];

export function ScanView() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const cameraInputRef = useRef<HTMLInputElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [query, setQuery] = useState("");
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [liveCamera, setLiveCamera] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [statusIdx, setStatusIdx] = useState(0);
  const [nonOrgMessage, setNonOrgMessage] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [aiConfigured, setAiConfigured] = useState<boolean | null>(null);

  useEffect(() => {
    void ensureSeeded();
    fetch("/api/status")
      .then((r) => r.json())
      .then((d: { aiConfigured?: boolean }) =>
        setAiConfigured(Boolean(d.aiConfigured))
      )
      .catch(() => setAiConfigured(false));

    return () => stopCamera();
  }, []);

  useEffect(() => {
    if (!scanning) return;
    const id = setInterval(() => {
      setStatusIdx((prev) => (prev + 1) % SCAN_MESSAGES.length);
    }, 1100);
    return () => clearInterval(id);
  }, [scanning]);

  function stopCamera() {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setLiveCamera(false);
  }

  async function toggleLiveCamera() {
    playClick();
    if (liveCamera) {
      stopCamera();
      return;
    }
    setErrorMsg(null);
    if (!navigator.mediaDevices?.getUserMedia) {
      cameraInputRef.current?.click();
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
        audio: false,
      });
      streamRef.current = stream;
      setLiveCamera(true);
      setPreviewUrl(null);
      requestAnimationFrame(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      });
    } catch {
      cameraInputRef.current?.click();
    }
  }

  async function captureFromVideo() {
    if (!videoRef.current) return;
    playScanBeep();
    const video = videoRef.current;
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const raw = canvas.toDataURL("image/jpeg", 0.9);
    stopCamera();
    try {
      const compressed = await compressDataUrl(raw);
      setPreviewUrl(compressed);
      await runIdentify({ imageBase64: compressed });
    } catch {
      setErrorMsg("Could not compress captured frame. Please try uploading a photo.");
    }
  }

  async function handleFileSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    stopCamera();
    setErrorMsg(null);
    setNonOrgMessage(null);
    try {
      const compressed = await compressImageFile(file);
      setPreviewUrl(compressed);
      await runIdentify({ imageBase64: compressed });
    } catch {
      setErrorMsg("Could not process that image. Try a JPEG or PNG photo.");
    } finally {
      e.target.value = "";
    }
  }

  async function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed || scanning) return;
    playClick();
    setPreviewUrl(null);
    await runIdentify({ queryName: trimmed });
  }

  async function runIdentify(payload: {
    imageBase64?: string;
    queryName?: string;
  }) {
    setScanning(true);
    setErrorMsg(null);
    setNonOrgMessage(null);
    setStatusIdx(0);
    playScanBeep();

    try {
      const prefs = loadPrefs();
      const preferredLanguages = Array.from(
        new Set([prefs.preferredLanguage, ...DEFAULT_PREFERRED_LANGUAGES])
      );

      const res = await fetch("/api/identify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, preferredLanguages }),
      });

      const data = (await res.json()) as IdentifyResponse & {
        error?: string;
        code?: string;
      };

      if (!res.ok) {
        playErrorBuzz();
        setErrorMsg(
          data.error ??
            "Identification failed. Check your .env.local setup or try a Starter Specimen."
        );
        return;
      }

      if (!data.isOrganism) {
        playErrorBuzz();
        setNonOrgMessage(data.reason);
        return;
      }

      const { entry, isNew } = await saveDiscoveredEntry(data.entry);
      playDiscoveryChime();
      router.push(`/dex/${entry.id}${isNew ? "?new=1" : ""}`);
    } catch {
      playErrorBuzz();
      setErrorMsg("Network error reaching /api/identify. Check your connection.");
    } finally {
      setScanning(false);
    }
  }

  return (
    <div className="space-y-4">
      {/* Friendly env missing indicator */}
      {aiConfigured === false && (
        <div className="dex-card-sm bg-[#EAE3D2] p-3 flex items-start gap-2.5 text-xs">
          <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#00A896]" />
          <p className="leading-snug text-[#1C1F1D]">
            <strong className="font-mono uppercase">Starter Mode:</strong>{" "}
            Live scanning needs{" "}
            <code className="font-mono bg-[#FFFDF8] px-1 border border-[#1C1F1D] rounded">
              VISION_API_KEY
            </code>{" "}
            in <code className="font-mono">.env.local</code>. Tap any Starter
            Specimen below to explore the full BioDex right now.
          </p>
        </div>
      )}

      {/* Main Viewfinder Frame */}
      <section className="dex-card overflow-hidden">
        <div className="bg-[#EAE3D2] px-3.5 py-2 border-b-2 border-[#1C1F1D] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#E53935] border border-[#1C1F1D] dex-led-pulse" />
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider">
              Specimen Scanner
            </span>
          </div>
          <span className="font-mono text-[10px] font-bold uppercase text-[#5A625E]">
            {scanning ? "SCANNING" : liveCamera ? "LIVE CAM" : "READY"}
          </span>
        </div>

        <div className="relative dex-dot-grid aspect-[4/3] sm:aspect-[16/10] w-full flex flex-col items-center justify-center overflow-hidden p-4 border-b-2 border-[#1C1F1D]">
          {/* Viewfinder corner brackets */}
          <span className="absolute top-3 left-3 w-6 h-6 border-t-[3px] border-l-[3px] border-[#1C1F1D] pointer-events-none" />
          <span className="absolute top-3 right-3 w-6 h-6 border-t-[3px] border-r-[3px] border-[#1C1F1D] pointer-events-none" />
          <span className="absolute bottom-3 left-3 w-6 h-6 border-b-[3px] border-l-[3px] border-[#1C1F1D] pointer-events-none" />
          <span className="absolute bottom-3 right-3 w-6 h-6 border-b-[3px] border-r-[3px] border-[#1C1F1D] pointer-events-none" />

          {liveCamera ? (
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="w-full h-full object-cover rounded-lg border-2 border-[#1C1F1D]"
            />
          ) : previewUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={previewUrl}
              alt="Specimen preview"
              className="w-full h-full object-contain rounded-lg"
            />
          ) : (
            <div className="text-center max-w-xs space-y-2">
              <div className="w-16 h-16 mx-auto rounded-full bg-[#FFFDF8] border-2 border-[#1C1F1D] shadow-[3px_3px_0px_#1C1F1D] flex items-center justify-center">
                <Camera className="w-8 h-8 text-[#E53935]" />
              </div>
              <h1 className="font-display font-bold text-xl text-[#1C1F1D]">
                Point at Flora, Fauna, or Fungi
              </h1>
              <p className="text-xs text-[#5A625E]">
                Photos are compressed client-side to 800px JPEG before lookup.
              </p>
            </div>
          )}

          {/* Animated Scanning Laser */}
          {scanning && (
            <div className="absolute inset-0 bg-[#1C1F1D]/20 flex flex-col items-center justify-center p-4">
              <div className="absolute left-3 right-3 h-1 bg-[#E53935] border-y border-[#1C1F1D] dex-scan-laser" />
              <div className="dex-card-sm px-4 py-2.5 bg-[#FFFDF8] text-center z-10">
                <p className="font-mono text-xs font-bold uppercase text-[#E53935]">
                  Scanning Specimen
                </p>
                <p className="text-xs font-semibold text-[#1C1F1D] mt-0.5">
                  {SCAN_MESSAGES[statusIdx]}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Action buttons */}
        <div className="p-3.5 bg-[#FFFDF8] grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {liveCamera ? (
            <button
              type="button"
              onClick={captureFromVideo}
              disabled={scanning}
              className="dex-btn col-span-2 sm:col-span-1 py-2.5 px-3 bg-[#E53935] text-[#FFFDF8] text-xs font-mono uppercase flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Camera className="w-4 h-4" /> Capture Frame
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                playClick();
                cameraInputRef.current?.click();
              }}
              disabled={scanning}
              className="dex-btn py-2.5 px-3 bg-[#E53935] text-[#FFFDF8] text-xs font-mono uppercase flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Camera className="w-4 h-4" /> Snap Photo
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              playClick();
              fileInputRef.current?.click();
            }}
            disabled={scanning}
            className="dex-btn py-2.5 px-3 bg-[#00A896] text-[#FFFDF8] text-xs font-mono uppercase flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Upload className="w-4 h-4" /> Upload
          </button>

          <button
            type="button"
            onClick={toggleLiveCamera}
            disabled={scanning}
            className="dex-btn col-span-2 sm:col-span-1 py-2.5 px-3 bg-[#EAE3D2] text-[#1C1F1D] text-xs font-mono uppercase flex items-center justify-center gap-1.5 cursor-pointer"
          >
            {liveCamera ? (
              <>
                <VideoOff className="w-4 h-4" /> Stop Cam
              </>
            ) : (
              <>
                <Video className="w-4 h-4" /> Live Lens
              </>
            )}
          </button>
        </div>

        {/* Hidden file inputs */}
        <input
          ref={cameraInputRef}
          type="file"
          accept="image/*"
          capture="environment"
          className="hidden"
          onChange={handleFileSelect}
        />
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileSelect}
        />
      </section>

      {/* Quick Text Search Fallback */}
      <form onSubmit={handleSearchSubmit} className="dex-card p-3 flex gap-2">
        <div className="relative flex-1 min-w-0">
          <Search className="w-4 h-4 text-[#5A625E] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Or type a species (e.g. Neem tree, Peacock)..."
            className="w-full h-10 pl-9 pr-3 bg-[#F5F1E8] border-2 border-[#1C1F1D] rounded-lg text-sm font-medium focus:outline-none focus:bg-[#FFFDF8]"
          />
        </div>
        <button
          type="submit"
          disabled={scanning || !query.trim()}
          className="dex-btn px-4 h-10 bg-[#1C1F1D] text-[#FFFDF8] text-xs font-mono uppercase disabled:opacity-50 shrink-0 cursor-pointer"
        >
          Lookup
        </button>
      </form>

      {/* Non-organism playful error */}
      {nonOrgMessage && (
        <div className="dex-card-sm bg-[#F4A261] p-3.5 flex items-start gap-2.5">
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-[#1C1F1D]" />
          <div>
            <p className="font-mono text-[11px] font-bold uppercase text-[#1C1F1D]">
              No Biological Specimen Detected
            </p>
            <p className="text-sm font-medium text-[#1C1F1D] mt-0.5">
              {nonOrgMessage}
            </p>
          </div>
        </div>
      )}

      {/* General / env error */}
      {errorMsg && (
        <div className="dex-card-sm bg-[#FFFDF8] border-[#E53935] p-3.5 flex items-start gap-2.5">
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-[#E53935]" />
          <p className="text-xs sm:text-sm font-medium text-[#1C1F1D] leading-snug">
            {errorMsg}
          </p>
        </div>
      )}

      {/* Try a Starter Specimen Quick-Chips */}
      <section className="dex-card p-3.5">
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-[#E53935]" />
            <h2 className="font-mono text-[11px] font-bold uppercase tracking-wider">
              Try a Starter Specimen
            </h2>
          </div>
          <Link
            href="/collection"
            onClick={() => playClick()}
            className="inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase text-[#00A896] hover:underline"
          >
            View All <ArrowRight className="w-3 h-3" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {STARTER_SPECIMENS.map((spec) => (
            <Link
              key={spec.id}
              href={`/dex/${spec.id}`}
              onClick={() => playClick()}
              className="flex items-center gap-3 p-2.5 bg-[#F5F1E8] border-2 border-[#1C1F1D] rounded-lg hover:bg-[#EAE3D2] transition-transform active:translate-x-[1px] active:translate-y-[1px]"
            >
              <div className="w-12 h-12 rounded-md border-2 border-[#1C1F1D] dex-dot-grid flex items-center justify-center shrink-0 overflow-hidden p-1">
                {spec.images.referenceUrl && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={spec.images.referenceUrl}
                    alt={spec.commonName}
                    className="w-full h-full object-contain"
                  />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <span className="font-mono text-[10px] font-bold text-[#5A625E] block">
                  {formatDexNumber(spec.dexNumber)} · {spec.kingdom}
                </span>
                <span className="font-display font-bold text-sm text-[#1C1F1D] block truncate">
                  {spec.commonName}
                </span>
                <span className="font-mono italic text-[10px] text-[#5A625E] block truncate">
                  {spec.scientificName}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
