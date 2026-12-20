import Image from "next/image";

interface BrandLogoProps {
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
  showTagline?: boolean;
}

export function BrandLogo({
  variant = "light",
  size = "md",
  showTagline = false,
}: BrandLogoProps) {
  const dimensions =
    size === "lg"
      ? { width: 192, height: 64, className: "h-12 sm:h-14 w-auto" }
      : size === "sm"
      ? { width: 132, height: 44, className: "h-8 sm:h-10 w-auto" }
      : { width: 156, height: 52, className: "h-11 w-auto" };

  return (
    <span className="inline-flex flex-col leading-none select-none">
      <Image
        src="/images/ruchi/footer-logo.svg"
        alt="Ruchi Indian Takeaway"
        width={dimensions.width}
        height={dimensions.height}
        unoptimized
        priority={size === "sm"}
        className={`${dimensions.className} object-contain ${
          variant === "dark" ? "invert" : ""
        }`}
      />
      {showTagline && (
        <span className="text-[10px] font-medium uppercase tracking-[0.28em] mt-1.5 text-saffron-light/90">
          Indian Takeaway
        </span>
      )}
    </span>
  );
}
