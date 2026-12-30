"use client";

import { useEffect, useRef } from "react";
import type { Branch } from "@/data/branches";
import { BRANCH_MAP_TILE, createBranchIcon } from "@/components/branches/branch-map-shared";
import "leaflet/dist/leaflet.css";

export function BranchDetailMap({ branch }: { branch: Branch }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<import("leaflet").Map | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let cancelled = false;
    let t1 = 0;
    let t2 = 0;

    void import("leaflet").then((L) => {
      if (cancelled || !containerRef.current) return;

      const map = L.map(container, {
        scrollWheelZoom: false,
        attributionControl: true,
        dragging: true,
      });

      L.tileLayer(BRANCH_MAP_TILE.url, {
        maxZoom: 19,
        attribution: BRANCH_MAP_TILE.attribution,
      }).addTo(map);

      const latLng = L.latLng(branch.lat, branch.lng);
      const marker = L.marker(latLng, {
        icon: createBranchIcon(L, true),
        title: branch.name,
      });

      marker.addTo(map);

      map.setView(latLng, 15);

      const fixSize = () => map.invalidateSize({ animate: false });
      requestAnimationFrame(fixSize);
      t1 = window.setTimeout(fixSize, 120);
      t2 = window.setTimeout(fixSize, 400);

      mapRef.current = map;
    });

    return () => {
      cancelled = true;
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      mapRef.current?.remove();
      mapRef.current = null;
    };
  }, [branch]);

  return (
    <div
      ref={containerRef}
      className="branch-map-viewport branch-map-viewport--embed font-sans h-40 w-full lg:h-44"
      aria-label={`موقعیت ${branch.name} روی نقشه`}
    />
  );
}