import Link from "next/link";

export default function BrandLogo({ size = "md", variant = "light", hideTagline = false }) {
  const isLarge = size === "lg";
  const isCompact = size === "sm";
  const isDark = variant === "dark";

  return (
    <Link
      href="/"
      className="inline-flex flex-col items-center select-none group"
    >
      <div
        className={`overflow-hidden rounded-xl transition-transform duration-200 group-hover:scale-[1.02] ${
          isDark
            ? "bg-[#FFFBEB] px-3 py-1.5 border border-amber-200/30 shadow-md"
            : isCompact
            ? "bg-[#FFFBEB] px-2 py-0.5 border border-amber-200/90 shadow-2xs"
            : "bg-[#FFFBEB] px-2.5 py-1 border border-amber-200/90 shadow-2xs"
        }`}
      >
        <img
          src="/logo.png"
          alt="सच की राह"
          className={`w-auto object-contain rounded-lg ${
            isLarge
              ? "h-20 sm:h-24"
              : isCompact
              ? "h-10 sm:h-12"
              : "h-14 sm:h-17"
          }`}
        />
      </div>

      {!hideTagline && (
        <span
          className={`mt-1.5 font-extrabold tracking-[0.12em] ${
            isDark ? "text-stone-200" : "text-slate-800"
          } ${isLarge ? "text-xs sm:text-sm" : "text-[11px] sm:text-xs"}`}
        >
          निष्पक्ष <span className={isDark ? "text-red-500" : "text-red-700"}>•</span> निर्भीक{" "}
          <span className={isDark ? "text-red-500" : "text-red-700"}>•</span> विश्वसनीय
        </span>
      )}
    </Link>
  );
}