import Image from "next/image";
import { useId } from "react";

type PhotoSource = {
  src: string;
  alt: string;
};

type PhotoProps = {
  image?: PhotoSource;
  sizes?: string;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
};

export function Photo({
  image,
  sizes = "(max-width: 768px) 100vw, 50vw",
  className = "",
  imageClassName = "object-cover",
  priority = false,
}: PhotoProps) {
  const patternId = `photo-lines-${useId().replaceAll(":", "")}`;

  return (
    <div
      className={`relative isolate overflow-hidden rounded-[1.5rem] border border-gold/50 bg-secondary shadow-sm ${className}`}
    >
      {image ? (
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          preload={priority}
          className={imageClassName}
        />
      ) : (
        <div
          role="img"
          aria-label="Photo placeholder"
          className="absolute inset-0 grid place-items-center overflow-hidden bg-gradient-to-br from-primary/30 via-secondary to-background"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 240 240"
            className="absolute inset-0 size-full text-gold/35"
            fill="none"
          >
            <defs>
              <pattern
                id={patternId}
                width="18"
                height="18"
                patternTransform="rotate(35)"
                patternUnits="userSpaceOnUse"
              >
                <path d="M0 0V18" stroke="currentColor" strokeWidth="0.7" />
              </pattern>
            </defs>
            <rect width="240" height="240" fill={`url(#${patternId})`} />
            <circle cx="120" cy="96" r="31" fill="currentColor" opacity=".14" />
            <path
              d="M53 210c8-39 33-58 67-58s59 19 67 58"
              stroke="currentColor"
              strokeWidth="1.2"
            />
          </svg>
          {process.env.NODE_ENV !== "production" ? (
            <span className="relative rounded-full border border-gold/40 bg-background/70 px-3 py-1 text-xs text-muted-foreground backdrop-blur">
              Your photo here
            </span>
          ) : null}
        </div>
      )}
    </div>
  );
}
