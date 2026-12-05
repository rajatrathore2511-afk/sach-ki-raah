"use client";

import { useEffect, useRef } from "react";

/**
 * Smart Google AdSense Slot:
 * - Renders nothing when NEXT_PUBLIC_ADSENSE_CLIENT_ID is missing (prevents AdSense "under construction" rejection).
 * - Automatically initializes real Google Ads once AdSense ID is added in .env.
 */
export default function AdSlot({
  slotId,
  format = "auto",
  layout = "",
  className = "",
  style = { display: "block" },
}) {
  const pushedRef = useRef(false);
  const clientId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID;

  useEffect(() => {
    if (!clientId || !slotId || pushedRef.current) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      pushedRef.current = true;
    } catch (err) {
      // Ignore duplicate push in strict mode
    }
  }, [clientId, slotId]);

  // Approval phase: keep clean editorial layout with zero empty ad boxes
  if (!clientId || !slotId) {
    return null;
  }

  return (
    <div className={`my-4 overflow-hidden text-center ${className}`}>
      <span className="block text-[10px] uppercase tracking-widest text-stone-400 mb-1">
        विज्ञापन
      </span>
      <ins
        className="adsbygoogle"
        style={style}
        data-ad-client={clientId}
        data-ad-slot={slotId}
        data-ad-format={format}
        {...(layout ? { "data-ad-layout": layout } : {})}
        data-full-width-responsive="true"
      />
    </div>
  );
}