import imageData from "@/content/seo/images.json";

type ImageMetadata = { src: string; width: number; height: number; bytes: number };
export const imageMetadata: Record<string, ImageMetadata> = imageData;

function attribute(value: string) {
  return value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export function optimizeContentImages(html: string, title: string) {
  return html.replace(/<img\b[^>]*>/gi, tag => {
    const src = /\bsrc="([^"]+)"/i.exec(tag)?.[1];
    if (!src) return tag;
    const metadata = imageMetadata[src.replace(/&amp;/g, "&")];
    let result = tag.replace(/\s(?:loading|decoding|width|height)="[^"]*"/gi, "");
    if (metadata) result = result.replace(/\bsrc="[^"]+"/i, `src="${attribute(metadata.src)}"`);
    const alt = /\balt="([^"]*)"/i.exec(result)?.[1];
    if (!alt?.trim()) {
      result = result.replace(/\s+alt="[^"]*"/i, "");
      result = result.replace(/<img/i, `<img alt="${attribute(title)}"`);
    }
    return result.replace(/\s*\/?\s*>$/, ` loading="lazy" decoding="async"${metadata ? ` width="${metadata.width}" height="${metadata.height}"` : ""}>`);
  });
}