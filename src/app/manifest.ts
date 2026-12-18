import type { MetadataRoute } from "next";

// Installable app on phones. "Share → PixelScam" from WhatsApp, SMS or any browser opens /share with the link, text or QR image.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "PixelScam: see through the scam",
    short_name: "PixelScam",
    description: "Check links, messages, QR codes and files for scams before you tap.",
    id: "/",
    start_url: "/share",
    scope: "/",
    display: "standalone",
    background_color: "#04121A",
    theme_color: "#04121A",
    orientation: "portrait",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    share_target: {
      action: "/share-target",
      method: "POST",
      enctype: "multipart/form-data",
      params: { title: "title", text: "text", url: "url", files: [{ name: "image", accept: ["image/*"] }] },
    },
  } as MetadataRoute.Manifest;
}
