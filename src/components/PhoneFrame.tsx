import Image from "next/image";

// A phone-shaped frame for a portrait (9:16) image. The picture is cropped to
// 9:16, so only pass images that are already vertical.
export function PhoneFrame({
  src,
  alt,
  width,
  height,
  priority = false,
  sizes = "(min-width: 1024px) 18rem, 70vw",
  className = "",
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
  sizes?: string;
  className?: string;
}) {
  return (
    <div
      className={`relative mx-auto w-full max-w-[18rem] rounded-[2.75rem] border border-paper/20 bg-ink-soft p-3 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)] ${className}`}
    >
      <div className="relative overflow-hidden rounded-[2.1rem] bg-ink">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          priority={priority}
          sizes={sizes}
          className="aspect-[9/16] w-full object-cover"
        />
        <span
          aria-hidden="true"
          className="absolute left-1/2 top-3 h-5 w-20 -translate-x-1/2 rounded-full bg-ink"
        />
      </div>
    </div>
  );
}
