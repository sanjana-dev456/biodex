import { HandheldShell } from "@/components/dex/HandheldShell";
import { ScanView } from "@/components/dex/ScanView";

export default function HomePage() {
  return (
    <HandheldShell>
      <ScanView />
    </HandheldShell>
  );
}
