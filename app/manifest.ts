import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "BioDex — Pocket Field Guide",
    short_name: "BioDex",
    description:
      "Snap or search any plant, animal, or fungus to log a tactile field-guide card in your personal BioDex.",
    start_url: "/",
    display: "standalone",
    background_color: "#F5F1E8",
    theme_color: "#E53935",
    orientation: "portrait",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
