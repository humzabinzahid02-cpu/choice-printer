import Image from "next/image";

interface OptionCardVisualProps {
  name: string;
  category: string;
  accent?: string;
  image?: string;
}

function slugify(str: string) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function OptionCardVisual({
  name,
  category,
  image,
}: OptionCardVisualProps) {
  if (image && !image.endsWith(".svg")) {
    return (
      <Image
        src={image}
        alt={`${name} — ${category} by Choice Printer`}
        fill
        sizes="(max-width: 640px) 100vw, 50vw"
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
    );
  }

  const src =
    image ?? `/images/options/${slugify(category)}--${slugify(name)}.svg`;

  return (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      src={src}
      alt={`${name} — ${category} by Choice Printer`}
      loading="lazy"
      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
    />
  );
}
