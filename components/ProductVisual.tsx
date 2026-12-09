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
  const src = image ?? `/images/${slug}.svg`;

  if (src.endsWith(".svg")) {
    return (
      /* eslint-disable-next-line @next/next/no-img-element */
      <img
        src={src}
        alt={`${title} by Choice Printer`}
        loading="lazy"
        className={`h-full w-full object-cover ${className}`}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={`${title} by Choice Printer`}
      fill
      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      className={`object-cover ${className}`}
    />
  );
}
