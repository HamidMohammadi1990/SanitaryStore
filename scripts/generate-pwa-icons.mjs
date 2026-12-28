import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "public", "icons");
const appDir = path.join(root, "src", "app");

fs.mkdirSync(outDir, { recursive: true });

function markSvg({ rounded, inset = 0, badge = false }) {
  const r = rounded ? 11 : 0;
  const scale = inset ? (40 - inset * 2) / 40 : 1;

  if (badge) {
    return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" fill="none">
  ${gradients()}
  <circle cx="20" cy="20" r="19" fill="#161310"/>
  <circle cx="20" cy="20" r="19" fill="url(#bg)"/>
  ${sunGroup()}
</svg>`;
  }

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" fill="none">
  ${gradients()}
  <rect width="40" height="40" rx="${r}" fill="#161310"/>
  <rect width="40" height="40" rx="${r}" fill="url(#bg)"/>
  <rect width="40" height="40" rx="${r}" fill="url(#glow)"/>
  <rect x="0.55" y="0.55" width="38.9" height="38.9" rx="${Math.max(r - 0.4, 0)}" stroke="#C4A35A" stroke-opacity="0.28" stroke-width="0.55"/>
  <g transform="translate(${inset} ${inset}) scale(${scale})">
    ${sunGroup()}
  </g>
</svg>`;
}

function gradients() {
  return `<defs>
    <linearGradient id="bg" x1="8" y1="4" x2="34" y2="36" gradientUnits="userSpaceOnUse">
      <stop stop-color="#2a2218"/>
      <stop offset="0.45" stop-color="#161310"/>
      <stop offset="1" stop-color="#0b0907"/>
    </linearGradient>
    <radialGradient id="glow" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(13 10) rotate(48) scale(32)">
      <stop stop-color="#E6D3A3" stop-opacity="0.42"/>
      <stop offset="0.55" stop-color="#C4A35A" stop-opacity="0.08"/>
      <stop offset="1" stop-color="#C4A35A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="gold" x1="12" y1="8" x2="28" y2="32" gradientUnits="userSpaceOnUse">
      <stop stop-color="#F1E3C0"/>
      <stop offset="0.35" stop-color="#E6D3A3"/>
      <stop offset="0.7" stop-color="#C4A35A"/>
      <stop offset="1" stop-color="#8D6B2A"/>
    </linearGradient>
    <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="0.35" result="b"/>
      <feMerge>
        <feMergeNode in="b"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>`;
}

function sunGroup() {
  return `
  <circle cx="20" cy="20" r="16.25" stroke="#C4A35A" stroke-width="0.65" opacity="0.28"/>
  <circle cx="20" cy="20" r="12.85" stroke="#E6D3A3" stroke-width="0.45" opacity="0.16"/>
  <g fill="url(#gold)" filter="url(#soft)">
    <path opacity="0.95" d="M20 3.35L22.22 15.15L20 13.5L17.78 15.15Z"/>
    <path opacity="0.95" d="M20 6.15L21.55 15L20 13.85L18.45 15Z" transform="rotate(45 20 20)"/>
    <path opacity="0.95" d="M20 3.35L22.22 15.15L20 13.5L17.78 15.15Z" transform="rotate(90 20 20)"/>
    <path opacity="0.95" d="M20 6.15L21.55 15L20 13.85L18.45 15Z" transform="rotate(135 20 20)"/>
    <path opacity="0.95" d="M20 3.35L22.22 15.15L20 13.5L17.78 15.15Z" transform="rotate(180 20 20)"/>
    <path opacity="0.95" d="M20 6.15L21.55 15L20 13.85L18.45 15Z" transform="rotate(225 20 20)"/>
    <path opacity="0.95" d="M20 3.35L22.22 15.15L20 13.5L17.78 15.15Z" transform="rotate(270 20 20)"/>
    <path opacity="0.95" d="M20 6.15L21.55 15L20 13.85L18.45 15Z" transform="rotate(315 20 20)"/>
    <circle cx="20" cy="20" r="8.35"/>
  </g>
  <circle cx="20" cy="20" r="5.2" fill="#8D6B2A" opacity="0.38"/>
  <ellipse cx="20" cy="17.9" rx="2.85" ry="2" fill="#F8F1DC" opacity="0.28"/>
  <circle cx="20" cy="20" r="8.35" fill="none" stroke="#F1E3C0" stroke-width="0.35" opacity="0.35"/>`;
}

const anySvg = markSvg({ rounded: true, inset: 0 });
const squareSvg = markSvg({ rounded: false, inset: 0 });
const maskableSvg = markSvg({ rounded: false, inset: 7.2 });
const badgeSvg = markSvg({ rounded: false, badge: true });

fs.writeFileSync(path.join(outDir, "icon.svg"), anySvg);
fs.writeFileSync(path.join(outDir, "icon-square.svg"), squareSvg);
fs.writeFileSync(path.join(outDir, "icon-maskable.svg"), maskableSvg);
fs.writeFileSync(path.join(appDir, "icon.svg"), anySvg);

const anySizes = [16, 32, 48, 72, 96, 128, 144, 152, 167, 180, 192, 256, 384, 512, 1024];

async function png(svg, size, dest) {
  const buf = Buffer.from(svg);
  await sharp(buf, { density: Math.max(288, size * 4) })
    .resize(size, size, { fit: "fill" })
    .png({ compressionLevel: 9, adaptiveFiltering: true })
    .toFile(dest);
}

for (const size of anySizes) {
  await png(anySvg, size, path.join(outDir, `icon-${size}.png`));
}

await png(maskableSvg, 192, path.join(outDir, "maskable-192.png"));
await png(maskableSvg, 512, path.join(outDir, "maskable-512.png"));
await png(maskableSvg, 1024, path.join(outDir, "maskable-1024.png"));
await png(squareSvg, 180, path.join(outDir, "apple-touch-icon.png"));
await png(squareSvg, 180, path.join(appDir, "apple-icon.png"));
await png(anySvg, 32, path.join(appDir, "icon.png"));
await png(badgeSvg, 72, path.join(outDir, "badge-72.png"));
await png(badgeSvg, 96, path.join(outDir, "badge-96.png"));

console.log("PWA icons written to public/icons and src/app");
