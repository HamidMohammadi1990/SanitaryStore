"use client";

import { useEffect, useRef } from "react";
import type { Branch } from "@/data/branches";
import {
  BRANCH_MAP_TILE,
  branchTooltipHtml,
  createBranchIcon,
} from "@/components/branches/branch-map-shared";
import "leaflet/dist/leaflet.css";

type LeafletModule = typeof import("leaflet");

export function BranchesMap({
  branches,
  activeSlug,
  onSelect,
}: {
  branches: Branch[];
  activeSlug: string | null;
  onSelect: (slug: string) => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<import("leaflet").Map | null>(null);
  const markersRef = useRef<Map<string, import("leaflet").Marker>>(new Map());
  const leafletRef = useRef<LeafletModule | null>(null);
  const onSelectRef = useRef(onSelect);
  onSelectRef.current = onSelect;

  useEffect(() => {
    const container = containerRef.current;
    if (!container || mapRef.current) return;

    let cancelled = false;

    void import("leaflet").then((L) => {
      if (cancelled || !containerRef.current) return;
      leafletRef.current = L;

      const map = L.map(container, {
        scrollWheelZoom: false,
        attributionControl: true,
      });

      L.tileLayer(BRANCH_MAP_TILE.url, {
        maxZoom: 19,
        attribution: BRANCH_MAP_TILE.attribution,
      }).addTo(map);

      const bounds = L.latLngBounds([]);
      const markers = new Map<string, import("leaflet").Marker>();

      for (const branch of branches) {
        const latLng = L.latLng(branch.lat, branch.lng);
        bounds.extend(latLng);

        const marker = L.marker(latLng, {
          icon: createBranchIcon(L, false),
          title: branch.name,
        });

        marker.on("click", () => onSelectRef.current(branch.slug));
        marker.bindTooltip(branchTooltipHtml(branch), {
          direction: "top",
          offset: [0, -14],
          opacity: 1,
          className: "branch-map-tooltip",
          sticky: true,
        });

        marker.addTo(map);
        markers.set(branch.slug, marker);
      }

      if (bounds.isValid()) {
        map.fitBounds(bounds, { padding: [36, 36], maxZoom: 13 });
      } else {
        map.setView([35.78, 50.95], 11);
      }

      markersRef.current = markers;
      mapRef.current = map;

      requestAnimationFrame(() => map.invalidateSize());
    });

    return () => {
      cancelled = true;
      mapRef.current?.remove();
      mapRef.current = null;
      markersRef.current.clear();
      leafletRef.current = null;
    };
  }, [branches]);

  useEffect(() => {
    const L = leafletRef.current;
    if (!L) return;

    for (const branch of branches) {
      const marker = markersRef.current.get(branch.slug);
      if (!marker) continue;
      const active = branch.slug === activeSlug;
      marker.setIcon(createBranchIcon(L, active));
      if (active) {
        marker.openTooltip();
      } else {
        marker.closeTooltip();
      }
    }
  }, [activeSlug, branches]);

  return (
    <div
      ref={containerRef}
      className="branch-map-viewport font-sans z-0 min-h-[min(22rem,55vh)] w-full rounded-[1.35rem] border border-[var(--line)] sm:min-h-[26rem]"
      aria-label="نقشه شعب خورشید در کرج"
    />
  );
}