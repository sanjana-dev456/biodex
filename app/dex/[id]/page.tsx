import { Suspense } from "react";
import { HandheldShell } from "@/components/dex/HandheldShell";
import { EntryDetailClient } from "@/components/dex/EntryDetailClient";

export default async function DexDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <HandheldShell>
      <Suspense
        fallback={
          <div className="dex-card p-8 text-center">
            <p className="font-mono text-xs font-bold uppercase text-[#5A625E]">
              Opening Field Card...
            </p>
          </div>
        }
      >
        <EntryDetailClient id={id} />
      </Suspense>
    </HandheldShell>
  );
}
