"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import BrandLogo from "./BrandLogo";

export default function Footer() {
  const pathname = usePathname();

  // Hide public footer on Admin CMS pages
  if (pathname?.startsWith("/admin") || pathname?.startsWith("/rajat")) {
    return null;
  }

  return (
    <footer className="bg-slate-950 text-stone-200 border-t-4 border-red-700 mt-14">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5 space-y-4">
            <BrandLogo variant="dark" size="md" />
            <p className="text-[15px] leading-relaxed font-medium text-stone-300 max-w-md pt-1">
              <strong className="text-white font-extrabold">सच की राह</strong>{" "}
              भारत का एक स्वतंत्र डिजिटल हिंदी समाचार मंच है, जो देश, मध्य प्रदेश,
              शिक्षा व भर्ती, सरकारी योजनाओं और आपके शहर की सटीक व तथ्यपरक खबरें आप तक पहुंचाता
              है।
            </p>
            <p className="text-xs text-stone-400 font-semibold">
              प्रधान कार्यालय: भानपुरा, जिला मंदसौर, मध्य प्रदेश (458775)
            </p>
          </div>

          <div className="md:col-span-4 space-y-4">
            <h3 className="text-lg font-black text-white tracking-wide border-l-4 border-red-600 pl-3">
              प्रमुख श्रेणियां
            </h3>
            <ul className="space-y-2.5 text-[15px] font-bold text-stone-300">
              <li>
                <Link
                  href="/?category=national"
                  className="hover:text-amber-400 transition"
                >
                  देश की बड़ी खबरें
                </Link>
              </li>
              <li>
                <Link
                  href="/?category=local"
                  className="hover:text-amber-400 transition"
                >
                  अपना शहर (स्थानीय समाचार)
                </Link>
              </li>
              <li>
                <Link
                  href="/?category=education"
                  className="hover:text-amber-400 transition"
                >
                  शिक्षा, परीक्षा और भर्ती
                </Link>
              </li>
              <li>
                <Link
                  href="/?category=yojana"
                  className="hover:text-amber-400 transition"
                >
                  सरकारी योजनाएं और लाभ
                </Link>
              </li>
              <li>
                <Link
                  href="/?category=tech"
                  className="hover:text-amber-400 transition"
                >
                  टेक्नोलॉजी और ऑटोमोबाइल
                </Link>
              </li>
              <li>
                <Link
                  href="/?category=business"
                  className="hover:text-amber-400 transition"
                >
                  बिज़नेस और बाज़ार
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-4">
            <h3 className="text-lg font-black text-white tracking-wide border-l-4 border-amber-500 pl-3">
              नीतियां एवं संपर्क
            </h3>
            <ul className="space-y-2.5 text-[15px] font-bold text-stone-300">
              <li>
                <Link href="/about" className="hover:text-amber-400 transition">
                  हमारे बारे में (About Us)
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-amber-400 transition"
                >
                  संपर्क करें (Contact Us)
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy-policy"
                  className="hover:text-amber-400 transition"
                >
                  गोपनीयता नीति (Privacy Policy)
                </Link>
              </li>
              <li>
                <Link
                  href="/disclaimer"
                  className="hover:text-amber-400 transition"
                >
                  अस्वीकरण (Disclaimer)
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="hover:text-amber-400 transition"
                >
                  नियम एवं शर्तें (Terms & Conditions)
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-black/40 border-t border-slate-800/80 py-4">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 text-center text-sm font-bold text-stone-300 tracking-wide">
          © {new Date().getFullYear()}{" "}
          <span className="text-white font-extrabold">सच की राह</span>।
          सर्वाधिकार सुरक्षित।
        </div>
      </div>
    </footer>
  );
}
