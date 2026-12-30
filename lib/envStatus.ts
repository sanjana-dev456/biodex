export interface EnvCheckResult {
  configured: boolean;
  baseUrl: string;
  apiKey: string;
  model: string;
}

export function getVisionEnv(): EnvCheckResult {
  const baseUrl = (process.env.VISION_API_BASE_URL ?? "").trim().replace(/\/+$/, "");
  const apiKey = (process.env.VISION_API_KEY ?? "").trim();
  const model = (process.env.VISION_MODEL ?? "").trim();

  return {
    configured: Boolean(baseUrl && apiKey && model),
    baseUrl,
    apiKey,
    model,
  };
}
