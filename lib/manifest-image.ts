import manifest from "@/content/asset-manifest.json";
import { resolveImage } from "@/lib/image-fallback";
import { siteConfig } from "@/content/site-config";

/**
 * Resolve an image slot to a real CDN URL.
 *
 * The PLATFORM writes resolved Unsplash / brand image URLs into
 * content/asset-manifest.json (`images[slot]`) after intake. At build time we
 * read that slot; if it isn't populated yet we degrade gracefully to a
 * brand-gradient placeholder via resolveImage() so the page never ships a
 * broken <img>.
 */
export function img(slot: string, keyword?: string): string {
  const images = (manifest as { images?: Record<string, string> }).images || {};
  const url = images[slot];
  if (url && typeof url === "string" && url.length > 4) return url;
  return resolveImage({
    keyword: keyword || slot,
    brandColor: siteConfig.brand.primary,
  });
}
