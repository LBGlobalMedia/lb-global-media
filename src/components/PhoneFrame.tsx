import Image from "next/image";

// A phone-shaped frame for a portrait (9:16) image. The picture is cropped to
// 9:16, so only pass images that are already vertical.
export function PhoneFrame({
  src,
  alt,
  width,
  height,
  priority = false,
  size = "default",
  sizes = "(min-width: 1024px) 18rem, 70vw",
  className = "",
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
  size?: "default" | "small";
  sizes?: string;
  className?: string;
}) {
  const small = size === "small";

  return (
    <div
      className={`relative mx-auto w-full border border-paper/20 bg-ink-soft shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)] ${
        small
          ? "max-w-[9.5rem] rounded-[1.9rem] p-2"
          : "max-w-[18rem] rounded-[2.75rem] p-3"
      } ${className}`}
    >
      <div
        className={`relative overflow-hidden bg-ink ${
          small ? "rounded-[1.4rem]" : "rounded-[2.1rem]"
        }`}
      >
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
          className={`absolute left-1/2 -translate-x-1/2 rounded-full bg-ink ${
            small ? "top-2 h-3 w-12" : "top-3 h-5 w-20"
          }`}
        />
      </div>
    </div>
  );
}
