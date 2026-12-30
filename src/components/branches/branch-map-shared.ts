import type { Branch } from "@/data/branches";

export type LeafletModule = typeof import("leaflet");

export function branchMarkerHtml(active: boolean) {
  return `
    <span class="branch-map-marker__pin${active ? " branch-map-marker__pin--active" : ""}" role="presentation">
      <span class="branch-map-marker__icon" aria-hidden="true">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M3 9h18v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9Z"/>
          <path d="M3 9 5 3h14l2 6"/>
          <path d="M9 21v-5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v5"/>
        </svg>
      </span>
    </span>
  `;
}

export function createBranchIcon(L: LeafletModule, active: boolean) {
  return L.divIcon({
    className: "branch-map-marker",
    html: branchMarkerHtml(active),
    iconSize: [44, 52],
    iconAnchor: [22, 50],
    popupAnchor: [0, -46],
  });
}

export function branchTooltipHtml(branch: Branch) {
  const title = branch.name.replace(/</g, "&lt;");
  const meta = `${branch.city} · ${branch.area}`.replace(/</g, "&lt;");
  return `<div class="branch-map-tooltip__inner">
    <p class="branch-map-tooltip__title">${title}</p>
    <p class="branch-map-tooltip__meta">${meta}</p>
  </div>`;
}

export const BRANCH_MAP_TILE = {
  url: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
} as const;