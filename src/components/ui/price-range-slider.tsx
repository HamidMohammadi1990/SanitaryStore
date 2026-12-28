"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { formatNumber } from "@/lib/format";

export interface PriceRangeSliderProps {
  /** حداقل و حداکثر قابل انتخاب (همان واحد valueها، مثلاً میلیون تومان) */
  min: number;
  max: number;
  valueMin: number;
  valueMax: number;
  step?: number;
  unitLabel?: string;
  onChange?: (min: number, max: number) => void;
  /** بعد از رها کردن دستگیره */
  onCommit?: (min: number, max: number) => void;
  className?: string;
}

function clamp(n: number, lo: number, hi: number) {
  return Math.min(hi, Math.max(lo, n));
}

export function PriceRangeSlider({
  min,
  max,
  valueMin,
  valueMax,
  step = 1,
  unitLabel = "میلیون تومان",
  onChange,
  onCommit,
  className,
}: PriceRangeSliderProps) {
  const [lo, setLo] = useState(valueMin);
  const [hi, setHi] = useState(valueMax);
  const latest = useRef({ lo: valueMin, hi: valueMax });

  useEffect(() => {
    setLo(valueMin);
    setHi(valueMax);
    latest.current = { lo: valueMin, hi: valueMax };
  }, [valueMin, valueMax]);

  const span = max - min || 1;
  const fillLeft = ((Math.min(lo, hi) - min) / span) * 100;
  const fillWidth = ((Math.abs(hi - lo)) / span) * 100;

  const handleMin = useCallback(
    (next: number) => {
      const v = clamp(next, min, hi);
      setLo(v);
      latest.current = { lo: v, hi };
      onChange?.(v, hi);
    },
    [min, hi, onChange],
  );

  const handleMax = useCallback(
    (next: number) => {
      const v = clamp(next, lo, max);
      setHi(v);
      latest.current = { lo, hi: v };
      onChange?.(lo, v);
    },
    [lo, max, onChange],
  );

  const commitLatest = useCallback(() => {
    const { lo: finalLo, hi: finalHi } = latest.current;
    onCommit?.(finalLo, finalHi);
  }, [onCommit]);

  return (
    <div className={cn("space-y-3", className)}>
      <p className="text-center text-sm font-medium tabular-nums">
        {formatNumber(lo)} – {formatNumber(hi)} {unitLabel}
      </p>
      <div className="price-range" dir="ltr">
        <div className="price-range__track" aria-hidden />
        <div
          className="price-range__fill"
          style={{ left: `${fillLeft}%`, width: `${fillWidth}%` }}
          aria-hidden
        />
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={lo}
          aria-label="حداقل قیمت"
          className="price-range__input price-range__input--min"
          onChange={(e) => handleMin(Number(e.target.value))}
          onPointerUp={commitLatest}
          onKeyUp={commitLatest}
        />
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={hi}
          aria-label="حداکثر قیمت"
          className="price-range__input price-range__input--max"
          onChange={(e) => handleMax(Number(e.target.value))}
          onPointerUp={commitLatest}
          onKeyUp={commitLatest}
        />
      </div>
      <div className="flex justify-between text-[10px] text-[var(--muted)]" dir="ltr">
        <span>{formatNumber(min)}</span>
        <span>{formatNumber(max)}</span>
      </div>
    </div>
  );
}