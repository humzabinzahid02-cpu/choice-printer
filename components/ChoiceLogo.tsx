import Image from "next/image";

interface ChoiceLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  monogramOnly?: boolean;
}

/**
 * Renders the official Choice Printers monogram + wordmark from
 * Choice Printers Monogram Logo.png, alongside the cropped monogram option.
 */
export function ChoiceLogo({
  className = "",
  size = "md",
  monogramOnly = false,
}: ChoiceLogoProps) {
  if (monogramOnly) {
    const dim = size === "sm" ? 30 : size === "lg" ? 56 : 38;
    return (
      <span className={`inline-flex items-center select-none ${className}`}>
        <Image
          src="/images/choice-monogram.png"
          alt="Choice Printers"
          width={1410}
          height={815}
          unoptimized
          className="h-auto w-auto object-contain"
          style={{ height: dim, width: "auto" }}
          priority
        />
      </span>
    );
  }

  const height = size === "sm" ? 34 : size === "lg" ? 62 : 44;

  return (
    <span className={`inline-flex items-center select-none ${className}`}>
      <Image
        src="/images/choice-logo.png"
        alt="Choice Printers — Transforming Thoughts Into Tangible Prints"
        width={1512}
        height={1005}
        unoptimized
        className="w-auto object-contain"
        style={{ height, width: "auto" }}
        priority
      />
    </span>
  );
}
