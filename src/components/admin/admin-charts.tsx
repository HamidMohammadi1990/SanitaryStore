"use client";

import { useId, useMemo, useState } from "react";
import { cn } from "@/lib/cn";
import { formatCompactToman, formatNumber } from "@/lib/format";
import type { DashboardBar, DashboardPoint, DashboardSlice } from "@/lib/admin-dashboard-stats";

export function AdminAreaChart({ points }: { points: DashboardPoint[] }) {
  const gradientId = useId();
  const [active, setActive] = useState<number | null>(null);
  const w = 720;
  const h = 248;
  const padT = 18;
  const padR = 8;
  const padB = 32;
  const padL = 8;

  const chart = useMemo(() => {
    const max = Math.max(...points.map((item) => item.value), 1);
    const innerW = w - padL - padR;
    const innerH = h - padT - padB;
    const coords = points.map((point, index) => {
      const x = padL + (index / Math.max(points.length - 1, 1)) * innerW;
      const y = padT + innerH - (point.value / max) * innerH;
      return { ...point, x, y };
    });
    const line = coords.map((c, i) => `${i === 0 ? "M" : "L"}${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(" ");
    const area = `${line} L${coords.at(-1)?.x ?? 0},${padT + innerH} L${coords[0]?.x ?? 0},${padT + innerH} Z`;
    return { coords, line, area, innerH, padT, padL, padR };
  }, [points, w, h, padT, padR, padB, padL]);

  const hovered = active != null ? chart.coords[active] : chart.coords.at(-1);

  return (
    <div>
      <div className="mb-3 flex items-end justify-between gap-3">
        <div>
          <p className="text-xs text-[var(--muted)]">فروش نمایشی — ۱۲ هفته</p>
          <p className="mt-0.5 text-lg font-semibold">{hovered ? formatCompactToman(hovered.value) : "—"}</p>
        </div>
        {hovered ? (
          <p className="text-[11px] text-[var(--muted)]">
            {hovered.label} · {formatNumber(hovered.orders)} سفارش
          </p>
        ) : null}
      </div>
      <svg viewBox={`0 0 ${w} ${h}`} className="h-[13.5rem] w-full" role="img" aria-label="نمودار فروش هفتگی">
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#c4a35a" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#c4a35a" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75, 1].map((step) => (
          <line
            key={step}
            x1={chart.padL}
            x2={w - chart.padR}
            y1={chart.padT + chart.innerH * step}
            y2={chart.padT + chart.innerH * step}
            className="stroke-[var(--line)]"
            strokeWidth="1"
          />
        ))}
        <path d={chart.area} fill={`url(#${gradientId})`} />
        <path d={chart.line} fill="none" stroke="#c4a35a" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round" />
        {chart.coords.map((point, index) => (
          <g key={point.label}>
            <circle
              cx={point.x}
              cy={point.y}
              r={active === index ? 5 : 3.2}
              fill={active === index ? "#8d6b2a" : "#c4a35a"}
              className="stroke-[var(--surface)]"
              strokeWidth="2"
            />
            <rect
              x={point.x - 18}
              y={chart.padT}
              width="36"
              height={chart.innerH}
              fill="transparent"
              className="cursor-pointer"
              onMouseEnter={() => setActive(index)}
              onMouseLeave={() => setActive(null)}
            />
          </g>
        ))}
        {chart.coords
          .filter((_, index) => index % 2 === 0 || index === chart.coords.length - 1)
          .map((point) => (
            <text
              key={`l-${point.label}`}
              x={point.x}
              y={h - 8}
              textAnchor="middle"
              className="fill-[var(--muted)]"
              fontSize="11"
            >
              {point.label}
            </text>
          ))}
      </svg>
    </div>
  );
}

export function AdminDonut({ slices, caption }: { slices: DashboardSlice[]; caption: string }) {
  const total = slices.reduce((sum, item) => sum + item.value, 0) || 1;
  const r = 58;
  const c = 2 * Math.PI * r;
  let offset = 0;

  return (
    <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-center">
      <div className="relative size-40 shrink-0">
        <svg viewBox="0 0 160 160" className="-rotate-90 size-40" aria-hidden>
          <circle cx="80" cy="80" r={r} fill="none" className="stroke-[var(--surface-2)]" strokeWidth="18" />
          {slices.map((slice) => {
            const len = (slice.value / total) * c;
            const dash = `${len} ${c - len}`;
            const current = offset;
            offset += len;
            return (
              <circle
                key={slice.label}
                cx="80"
                cy="80"
                r={r}
                fill="none"
                stroke={slice.color}
                strokeWidth="18"
                strokeDasharray={dash}
                strokeDashoffset={-current}
                strokeLinecap="butt"
              />
            );
          })}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <p className="text-xl font-semibold leading-none">{formatNumber(total)}</p>
          <p className="mt-1 text-[10px] text-[var(--muted)]">{caption}</p>
        </div>
      </div>
      <ul className="w-full space-y-2 text-sm">
        {slices.map((slice) => (
          <li key={slice.label} className="flex items-center justify-between gap-3">
            <span className="flex items-center gap-2">
              <span className="size-2.5 rounded-full" style={{ background: slice.color }} />
              {slice.label}
            </span>
            <span className="shrink-0 whitespace-nowrap tabular-nums text-[var(--muted)]">
              {formatNumber(slice.value)} · {formatNumber(Math.round((slice.value / total) * 100))}٪
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function AdminBarList({ items }: { items: DashboardBar[] }) {
  const max = Math.max(...items.map((item) => item.value), 1);
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item.label}>
          <div className="mb-1 flex items-center justify-between text-sm">
            <span>{item.label}</span>
            <span className="text-[var(--muted)]">{item.hint}</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-[var(--surface-2)]">
            <div
              className="h-full rounded-full bg-gold"
              style={{ width: `${Math.max((item.value / max) * 100, 6)}%` }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}

export function TrendBadge({ delta }: { delta: number }) {
  const up = delta >= 0;
  return (
    <span
      className={cn(
        "rounded-md px-1.5 py-0.5 text-[11px] font-medium",
        up ? "bg-emerald-500/15 text-emerald-800 dark:text-emerald-300" : "bg-red-500/10 text-red-700 dark:text-red-300",
      )}
    >
      {up ? "↑" : "↓"} {formatNumber(Math.abs(delta))}٪
    </span>
  );
}
