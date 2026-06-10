import { PLATFORMS } from "@/lib/platforms";
import type { Platform } from "@/lib/types";

/**
 * Generates a self-contained SVG data URI thumbnail. Avoids any dependency on
 * external image hosts so the demo works fully offline.
 */
export function getPlaceholderThumbnail(seed: number, platform: Platform): string {
  const meta = PLATFORMS[platform];
  const hueShift = seed % 60;

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="640" height="360" viewBox="0 0 640 360">
      <defs>
        <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="hsl(${(244 + hueShift) % 360}, 78%, 60%)" />
          <stop offset="55%" stop-color="hsl(${(266 + hueShift) % 360}, 75%, 58%)" />
          <stop offset="100%" stop-color="hsl(${(190 + hueShift) % 360}, 80%, 55%)" />
        </linearGradient>
      </defs>
      <rect width="640" height="360" fill="url(#g)" />
      <circle cx="320" cy="180" r="54" fill="rgba(255,255,255,0.18)" />
      <path d="M306 156 L350 180 L306 204 Z" fill="white" />
      <text x="32" y="328" font-family="Arial, sans-serif" font-size="26" fill="rgba(255,255,255,0.9)" font-weight="700">${meta.name}</text>
    </svg>
  `.trim();

  const encoded = Buffer.from(svg).toString("base64");
  return `data:image/svg+xml;base64,${encoded}`;
}
