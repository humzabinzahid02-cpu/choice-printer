import Image from "next/image";
import { CLIENT_LOGOS } from "@/lib/site-data";

interface ClientCarouselProps {
  compact?: boolean;
}

export function ClientCarousel({ compact = false }: ClientCarouselProps) {
  const items = [...CLIENT_LOGOS, ...CLIENT_LOGOS];

  return (
    <div className="brand-marquee-edge-fade overflow-hidden w-full">
      <div className="brand-marquee-track flex w-max items-center gap-4 sm:gap-6 hover:[animation-play-state:paused]">
        {items.map((client, idx) => (
          <div
            key={`${client.name}-${idx}`}
            className={`flex shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white px-4 py-3 sm:px-6 sm:py-4 shadow-sm transition-transform duration-200 hover:scale-[1.03] ${
              compact ? "h-14 w-36 sm:h-18 sm:w-40" : "h-16 w-40 sm:h-24 sm:w-56"
            }`}
            title={client.name}
          >
            <Image
              src={client.logo}
              alt={client.name}
              width={260}
              height={110}
              quality={95}
              className="max-h-full max-w-full object-contain"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
