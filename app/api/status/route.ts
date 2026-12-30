import { NextResponse } from "next/server";
import { getVisionEnv } from "@/lib/envStatus";

export async function GET() {
  const env = getVisionEnv();
  return NextResponse.json({
    aiConfigured: env.configured,
    modelHint: env.configured ? env.model : null,
  });
}
