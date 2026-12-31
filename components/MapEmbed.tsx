"use client";

import { useState } from "react";
import { DIRECTIONS_URL, MAPS_EMBED, SITE } from "@/lib/site";

/** Placeholder first, Google Map on tap: keeps the page fast and loads no Google cookies until asked. */
export function MapEmbed() {
  const [open, setOpen] = useState(false);
  return (
    <div className="map" data-loc="map">
      {open ? (
        <iframe src={MAPS_EMBED} title={`Map showing ${SITE.name}`} loading="lazy" allowFullScreen referrerPolicy="no-referrer-when-downgrade" />
      ) : (
        <div className="map-ph">
          <p><strong>Above Radhika Sweets</strong><br />818 Jan Path, second floor</p>
          <button type="button" className="btn btn-teal" onClick={() => setOpen(true)}>Show the map</button>
          <a href={DIRECTIONS_URL} target="_blank" rel="noopener">Get directions</a>
        </div>
      )}
    </div>
  );
}
