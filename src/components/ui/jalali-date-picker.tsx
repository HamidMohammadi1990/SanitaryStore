"use client";

import { useState } from "react";
import DatePicker from "react-multi-date-picker";
import DateObject from "react-date-object";
import persian from "react-date-object/calendars/persian";
import gregorian from "react-date-object/calendars/gregorian";
import persian_fa from "react-date-object/locales/persian_fa";
import { CalendarDays } from "lucide-react";
import { cn } from "@/lib/cn";

const pickerInputClass =
  "w-full rounded-2xl border border-[var(--line)] bg-[var(--surface)] py-3 text-sm text-foreground outline-none transition-colors placeholder:text-[var(--muted)] focus:border-gold focus:ring-2 focus:ring-gold/20 dark:bg-[var(--surface-2)] ps-11 pe-4";

export function JalaliDatePicker({
  name,
  id,
  required,
  placeholder = "روی تقویم بزنید — مثلاً یکشنبه آینده",
  className,
}: {
  name: string;
  id?: string;
  required?: boolean;
  placeholder?: string;
  className?: string;
}) {
  const [iso, setIso] = useState("");
  const [value, setValue] = useState<DateObject | null>(null);
  const minDate = new DateObject({ calendar: persian });

  return (
    <div className={cn("relative", className)}>
      <DatePicker
        id={id}
        value={value}
        onChange={(date) => {
          if (!date || Array.isArray(date)) {
            setValue(null);
            setIso("");
            return;
          }
          const picked = date as DateObject;
          setValue(picked);
          setIso(picked.convert(gregorian).format("YYYY-MM-DD"));
        }}
        calendar={persian}
        locale={persian_fa}
        format="YYYY/MM/DD"
        minDate={minDate}
        placeholder={placeholder}
        inputClass={pickerInputClass}
        className="khorshid-calendar"
        containerClassName="khorshid-datepicker w-full"
        calendarPosition="bottom-start"
        arrow={false}
        fixMainPosition
      />
      <CalendarDays
        className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-gold-deep dark:text-gold-soft"
        aria-hidden
      />
      <input type="hidden" name={name} value={iso} required={required} />
    </div>
  );
}