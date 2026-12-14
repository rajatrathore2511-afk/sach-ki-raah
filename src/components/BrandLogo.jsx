import Link from "next/link";

export default function BrandLogo({ size = "md", variant = "light" }) {
  const isLarge = size === "lg";
  const isCompact = size === "sm";
  const isDark = variant === "dark";

  return (
    <Link
      href="/"
      aria-label="सच की राह होमपेज"
      className="inline-flex items-center select-none group focus:outline-none"
    >
      <div
        className={`transition-transform duration-200 group-hover:scale-[1.02] ${
          isDark ? "bg-white rounded-lg px-2.5 py-1 shadow-md" : ""
        }`}
      >
        <img
          src="/logo.png"
          alt="सच की राह - निष्पक्ष • निर्भीक • विश्वसनीय"
          className={`w-auto object-contain ${
            !isDark ? "mix-blend-multiply" : ""
          } ${
            isLarge
              ? "h-16 sm:h-20"
              : isCompact
              ? "h-10 sm:h-11"
              : "h-13 sm:h-15"
          }`}
        />
      </div>
    </Link>
  );
}
