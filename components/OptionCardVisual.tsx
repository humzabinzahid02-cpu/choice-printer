import Image from "next/image";

interface OptionCardVisualProps {
  name: string;
  category: string;
  accent?: string;
  image?: string;
}

const CATEGORY_STUDIO_IMAGES: Record<string, string[]> = {
  "paperboard-type": [
    "/images/eco-color-prints.png",
    "/images/eco-friendly-packaging.png",
    "/images/luxury.jpg",
    "/images/custom-packaging.png",
  ],
  "coating-type": [
    "/images/luxury.jpg",
    "/images/business-print-materials.png",
    "/images/retail-display-packaging.png",
  ],
  "special-finishes": [
    "/images/luxury.jpg",
    "/images/business-print-materials.png",
    "/images/garment.jpg",
  ],
  "box-types": [
    "/images/custom-packaging.png",
    "/images/retail-display-packaging.png",
    "/images/luxury.jpg",
    "/images/eco-friendly-packaging.png",
  ],
  "printing-methods": [
    "/images/eco-color-prints.png",
    "/images/business-print-materials.png",
    "/images/custom-packaging.png",
  ],
  "window-options": [
    "/images/retail-display-packaging.png",
    "/images/custom-packaging.png",
    "/images/textile-home.jpg",
  ],
  inserts: [
    "/images/eco-friendly-packaging.png",
    "/images/luxury.jpg",
    "/images/textile-home.jpg",
  ],
  "safety-security": [
    "/images/labels.jpg",
    "/images/custom-packaging.png",
    "/images/retail-display-packaging.png",
  ],
  "packaging-accessories": [
    "/images/garment.jpg",
    "/images/eco-friendly-packaging.png",
    "/images/luxury.jpg",
  ],
  "stickers-labels": [
    "/images/labels.jpg",
    "/images/garment.jpg",
  ],
  "hang-tags-cards": [
    "/images/garment.jpg",
    "/images/textile-home.jpg",
    "/images/business-print-materials.png",
  ],
  "bag-handles": [
    "/images/eco-friendly-packaging.png",
    "/images/garment.jpg",
    "/images/luxury.jpg",
  ],
};

const FALLBACK_IMAGES = [
  "/images/custom-packaging.png",
  "/images/eco-color-prints.png",
  "/images/retail-display-packaging.png",
  "/images/eco-friendly-packaging.png",
  "/images/business-print-materials.png",
  "/images/luxury.jpg",
  "/images/garment.jpg",
  "/images/textile-home.jpg",
  "/images/labels.jpg",
];

function slugify(str: string) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function hashString(str: string) {
  let h = 0;
  for (let i = 0; i < str.length; i += 1) {
    h = (h * 31 + str.charCodeAt(i)) >>> 0;
  }
  return h;
}

export function OptionCardVisual({
  name,
  category,
  image,
}: OptionCardVisualProps) {
  const pool = CATEGORY_STUDIO_IMAGES[slugify(category)] ?? FALLBACK_IMAGES;
  const resolvedSrc =
    image && !image.endsWith(".svg")
      ? image
      : pool[hashString(name) % pool.length];

  return (
    <Image
      src={resolvedSrc}
      alt={`${name} — ${category} by Choice Printers`}
      fill
      unoptimized
      sizes="(max-width: 640px) 100vw, 50vw"
      className="object-cover transition-transform duration-500 group-hover:scale-105"
    />
  );
}
