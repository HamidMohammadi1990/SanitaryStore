import { useId } from "react";
import { cn } from "@/lib/cn";

export type SceneKind =
  | "hero"
  | "faucet"
  | "basin"
  | "vanity"
  | "flush"
  | "toilet"
  | "shower"
  | "bathtub"
  | "mirror"
  | "accessory"
  | "hood"
  | "cooktop"
  | "oven"
  | "sink"
  | "kitchen"
  | "blog";

const palettes: Record<SceneKind, { from: string; to: string; accent: string }> = {
  hero: { from: "#2a2218", to: "#0e0c0a", accent: "#c4a35a" },
  faucet: { from: "#d9cfc0", to: "#8f8476", accent: "#c4a35a" },
  basin: { from: "#efe7db", to: "#cbbba6", accent: "#8d6b2a" },
  vanity: { from: "#1f1a16", to: "#3b332b", accent: "#e6d3a3" },
  flush: { from: "#e7e2db", to: "#b7b0a6", accent: "#161310" },
  toilet: { from: "#f3eee6", to: "#cfc6b8", accent: "#8d6b2a" },
  shower: { from: "#2c3a3d", to: "#12191b", accent: "#c4a35a" },
  bathtub: { from: "#eadfd0", to: "#9d8b74", accent: "#fff8ee" },
  mirror: { from: "#1a1714", to: "#3a342c", accent: "#e6d3a3" },
  accessory: { from: "#2a241e", to: "#161310", accent: "#c4a35a" },
  hood: { from: "#161310", to: "#2b241c", accent: "#c4a35a" },
  cooktop: { from: "#0f0e0c", to: "#2a2420", accent: "#e05a3c" },
  oven: { from: "#1b1612", to: "#3a3128", accent: "#c4a35a" },
  sink: { from: "#cfd5d8", to: "#7d868b", accent: "#c4a35a" },
  kitchen: { from: "#241c16", to: "#0f0d0b", accent: "#c4a35a" },
  blog: { from: "#3a3228", to: "#161310", accent: "#e6d3a3" },
};

export function categoryToScene(categoryId: string): SceneKind {
  const map: Record<string, SceneKind> = {
    faucets: "faucet",
    "basin-faucets": "faucet",
    "kitchen-faucets": "sink",
    "shower-faucets": "shower",
    "bidet-faucets": "toilet",
    basins: "basin",
    "countertop-basins": "basin",
    "vessel-basins": "basin",
    vanities: "vanity",
    "flush-tanks": "flush",
    toilets: "toilet",
    showers: "shower",
    bathtubs: "bathtub",
    mirrors: "mirror",
    accessories: "accessory",
    hoods: "hood",
    cooktops: "cooktop",
    ovens: "oven",
    sinks: "sink",
  };
  return map[categoryId] ?? "basin";
}

export function ShowroomImage({
  kind,
  className,
}: {
  kind: SceneKind;
  className?: string;
  title?: string;
}) {
  const palette = palettes[kind];
  const uid = useId().replace(/:/g, "");

  return (
    <div className={cn("absolute inset-0 overflow-hidden", className)} aria-hidden>
      <svg viewBox="0 0 800 1000" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={palette.from} />
            <stop offset="100%" stopColor={palette.to} />
          </linearGradient>
          <radialGradient id={`${uid}-glow`} cx="70%" cy="20%" r="50%">
            <stop offset="0%" stopColor={palette.accent} stopOpacity="0.35" />
            <stop offset="100%" stopColor={palette.accent} stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="800" height="1000" fill={`url(#${uid}-bg)`} />
        <rect width="800" height="1000" fill={`url(#${uid}-glow)`} />
        <Scene kind={kind} accent={palette.accent} />
      </svg>
    </div>
  );
}

function Scene({ kind, accent }: { kind: SceneKind; accent: string }) {
  switch (kind) {
    case "hero":
      return (
        <g fill="none" stroke={accent} strokeWidth="3">
          <rect x="90" y="160" width="620" height="720" rx="28" opacity="0.35" />
          <rect x="160" y="430" width="220" height="140" rx="70" fill={accent} opacity="0.2" stroke="none" />
          <path d="M270 390 v40" />
          <circle cx="270" cy="370" r="16" fill={accent} stroke="none" />
          <rect x="430" y="520" width="200" height="320" rx="18" opacity="0.5" />
          <path d="M530 220 v90 M500 250 h60" opacity="0.8" />
          <circle cx="640" cy="180" r="48" fill={accent} opacity="0.25" stroke="none" />
        </g>
      );
    case "faucet":
      return (
        <g fill="none" stroke={accent} strokeWidth="10" strokeLinecap="round">
          <path d="M250 720 h300" opacity="0.4" />
          <path d="M400 720 v-220 c0-90 90-90 90-4" />
          <path d="M490 500 v40" />
          <circle cx="400" cy="740" r="18" fill={accent} stroke="none" />
          <rect x="370" y="430" width="60" height="24" rx="8" fill={accent} stroke="none" />
        </g>
      );
    case "basin":
      return (
        <g fill="none" stroke={accent} strokeWidth="8">
          <ellipse cx="400" cy="520" rx="210" ry="90" fill="#fff8ee" opacity="0.5" />
          <ellipse cx="400" cy="520" rx="150" ry="50" />
          <path d="M400 430 v40" />
          <rect x="368" y="390" width="64" height="22" rx="8" fill={accent} stroke="none" />
        </g>
      );
    case "vanity":
      return (
        <g fill="none" stroke={accent} strokeWidth="5">
          <rect x="150" y="360" width="500" height="420" rx="16" />
          <line x1="400" y1="360" x2="400" y2="780" />
          <ellipse cx="400" cy="330" rx="160" ry="46" fill="#f7f1e8" opacity="0.4" />
          <rect x="250" y="180" width="300" height="140" rx="8" opacity="0.6" />
        </g>
      );
    case "shower":
      return (
        <g fill="none" stroke={accent} strokeWidth="6" strokeLinecap="round">
          <path d="M250 180 h300 v80" />
          <circle cx="550" cy="280" r="70" />
          <g opacity="0.45" strokeWidth="3">
            <line x1="520" y1="370" x2="500" y2="520" />
            <line x1="550" y1="370" x2="550" y2="560" />
            <line x1="580" y1="370" x2="600" y2="520" />
          </g>
          <rect x="230" y="620" width="140" height="40" rx="20" />
        </g>
      );
    case "hood":
      return (
        <g fill="none" stroke={accent} strokeWidth="7">
          <path d="M220 430 L400 220 L580 430 Z" fill={accent} opacity="0.12" />
          <rect x="360" y="140" width="80" height="90" />
          <rect x="180" y="430" width="440" height="28" rx="4" fill={accent} opacity="0.4" stroke="none" />
        </g>
      );
    case "cooktop":
      return (
        <g fill="none" stroke={accent} strokeWidth="5">
          <rect x="140" y="300" width="520" height="380" rx="24" fill="#111" opacity="0.35" />
          {[
            [280, 420],
            [520, 420],
            [280, 600],
            [520, 600],
          ].map(([x, y]) => (
            <g key={`${x}-${y}`}>
              <circle cx={x} cy={y} r="62" />
              <circle cx={x} cy={y} r="28" />
            </g>
          ))}
        </g>
      );
    case "oven":
      return (
        <g fill="none" stroke={accent} strokeWidth="6">
          <rect x="180" y="180" width="440" height="620" rx="18" />
          <rect x="220" y="260" width="360" height="420" rx="8" fill="#0a0908" opacity="0.35" />
          <line x1="220" y1="220" x2="580" y2="220" />
          <circle cx="400" cy="720" r="10" fill={accent} stroke="none" />
        </g>
      );
    case "sink":
      return (
        <g fill="none" stroke={accent} strokeWidth="7">
          <rect x="150" y="380" width="500" height="260" rx="28" />
          <rect x="190" y="420" width="200" height="180" rx="16" />
          <rect x="420" y="420" width="190" height="180" rx="16" />
          <path d="M400 300 v80" />
        </g>
      );
    case "toilet":
    case "flush":
      return (
        <g fill="none" stroke={accent} strokeWidth="7">
          <rect x="300" y="220" width="200" height="160" rx="18" />
          <ellipse cx="400" cy="560" rx="150" ry="200" />
          <rect x="360" y="380" width="80" height="50" rx="8" fill={accent} opacity="0.3" stroke="none" />
        </g>
      );
    case "bathtub":
      return (
        <g fill="none" stroke={accent} strokeWidth="8">
          <ellipse cx="400" cy="560" rx="260" ry="120" fill="#fff8ee" opacity="0.25" />
          <path d="M160 560 c40-160 440-160 480 0" />
        </g>
      );
    case "mirror":
      return (
        <g fill="none" stroke={accent} strokeWidth="6">
          <rect x="220" y="180" width="360" height="520" rx="20" />
          <rect x="250" y="210" width="300" height="460" rx="8" fill={accent} opacity="0.08" />
        </g>
      );
    case "accessory":
      return (
        <g fill="none" stroke={accent} strokeWidth="6" strokeLinecap="round">
          <line x1="240" y1="360" x2="560" y2="360" />
          <line x1="280" y1="360" x2="280" y2="430" />
          <line x1="520" y1="360" x2="520" y2="430" />
          <circle cx="400" cy="560" r="40" />
        </g>
      );
    case "kitchen":
    case "blog":
      return (
        <g fill="none" stroke={accent} strokeWidth="5">
          <rect x="80" y="420" width="640" height="40" />
          <rect x="120" y="220" width="180" height="200" rx="8" />
          <rect x="500" y="180" width="180" height="240" rx="8" />
          <circle cx="400" cy="360" r="36" fill={accent} opacity="0.2" stroke="none" />
        </g>
      );
    default:
      return <circle cx="400" cy="500" r="80" fill={accent} opacity="0.3" />;
  }
}
