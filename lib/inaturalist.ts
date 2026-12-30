import type { IUCNCode } from "@/types/biodex";

interface INatTaxon {
  default_photo?: {
    medium_url?: string;
    attribution?: string;
  } | null;
  conservation_status?: {
    status?: string;
    status_name?: string;
  } | null;
}

interface INatResponse {
  results?: INatTaxon[];
}

export interface INatEnrichment {
  referenceUrl?: string;
  attribution?: string;
  conservationStatus?: {
    code: IUCNCode;
    label: string;
  };
}

const VALID_IUCN_LABELS: Record<IUCNCode, string> = {
  LC: "Least Concern",
  NT: "Near Threatened",
  VU: "Vulnerable",
  EN: "Endangered",
  CR: "Critically Endangered",
  EW: "Extinct in Wild",
  EX: "Extinct",
  DD: "Data Deficient",
  NE: "Not Evaluated",
};

function mapConservationStatus(
  raw?: string
): { code: IUCNCode; label: string } | undefined {
  if (!raw) return undefined;
  const code = raw.trim().toUpperCase() as IUCNCode;
  if (code in VALID_IUCN_LABELS) {
    return { code, label: VALID_IUCN_LABELS[code] };
  }
  return undefined;
}

export async function fetchINaturalistEnrichment(
  scientificName: string
): Promise<INatEnrichment | null> {
  if (!scientificName.trim()) return null;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 3000);

  try {
    const url = `https://api.inaturalist.org/v1/taxa?q=${encodeURIComponent(
      scientificName
    )}&per_page=1`;

    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        Accept: "application/json",
      },
      cache: "no-store",
    });

    if (!res.ok) return null;

    const data = (await res.json()) as INatResponse;
    const taxon = data.results?.[0];
    if (!taxon) return null;

    const enrichment: INatEnrichment = {};

    if (taxon.default_photo?.medium_url) {
      enrichment.referenceUrl = taxon.default_photo.medium_url;
      if (taxon.default_photo.attribution) {
        enrichment.attribution = taxon.default_photo.attribution;
      }
    }

    const mappedStatus = mapConservationStatus(taxon.conservation_status?.status);
    if (mappedStatus) {
      enrichment.conservationStatus = mappedStatus;
    }

    if (!enrichment.referenceUrl && !enrichment.conservationStatus) {
      return null;
    }

    return enrichment;
  } catch {
    return null;
  } finally {
    clearTimeout(timeoutId);
  }
}
