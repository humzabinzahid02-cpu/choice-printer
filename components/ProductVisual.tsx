import Image from "next/image";

interface ProductVisualProps {
  slug: string;
  title: string;
  image?: string;
  accentColor?: string;
  className?: string;
}

export function ProductVisual({
  slug,
  title,
  image,
  className = "",
}: ProductVisualProps) {
  const src = image ?? `/images/${slug}.png`;

  if (src.endsWith(".svg")) {
    return (
      /* eslint-disable-next-line @next/next/no-img-element */
      <img
        src={src}
        alt={`${title} by Choice Printers`}
        loading="lazy"
        className={`h-full w-full object-cover ${className}`}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={`${title} by Choice Printers`}
      fill
      loading="eager"
      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      className={`object-cover ${className}`}
    />
  );
}
