"use client";

import { useEffect } from "react";
import { trackCallClick, trackWhatsAppClick } from "@/lib/tracking";

/** One listener covers every tel: and wa.me link, so new links are tracked automatically. */
export function LinkTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.("a[href]");
      if (!link) return;
      const href = link.getAttribute("href") ?? "";
      const location = link.closest<HTMLElement>("[data-loc]")?.dataset.loc ?? "page";
      if (href.startsWith("tel:")) trackCallClick(location);
      else if (href.startsWith("https://wa.me/")) trackWhatsAppClick(location);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
