"use client";

import { usePathname } from "next/navigation";
import Script from "next/script";

export default function TrackingScripts() {
  const pathname = usePathname();

  // Admin panel par AdSense aur Analytics/GTM load nahi honge (AdSense policy & clean stats ke liye best)
  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <>
      {/* Google AdSense Auto Ads / Verification Script */}
      <Script
        id="google-adsense-script"
        async
        strategy="afterInteractive"
        src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1991954220892008"
        crossOrigin="anonymous"
      />

      {/* Google Tag Manager (GTM) */}
      <Script
        id="gtm-init-script"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-W2G75XW2');
          `,
        }}
      />
    </>
  );
}
