"use client";

import { Copy } from "lucide-react";
import { useFormContext, useWatch } from "react-hook-form";
import { DAY_LABEL, GOING_TIMES, RETURNING_TIMES, formatTime } from "@/lib/constants";
import type { ScheduleFormValues } from "@/lib/validation";
import { cn } from "@/lib/cn";
import { RouteDot } from "../TimeBadge";

type DayValues = ScheduleFormValues["days"][number];

export function WeeklyScheduleForm({ today }: { today: string | null }) {
  const {
    control,
    setValue,
    getValues,
    formState: { errors },
  } = useFormContext<ScheduleFormValues>();
  const days = useWatch({ control, name: "days" });
  const activeCount = days.filter((d) => d.active).length;

  function copyFirstToAll() {
    const all = getValues("days");
    const sourceIndex = all.findIndex((d) => d.active && (d.going || d.returning));
    if (sourceIndex < 0) return;
    const source = all[sourceIndex];
    all.forEach((d, i) => {
      if (d.active && i !== sourceIndex) {
        setValue(`days.${i}.going`, source.going, { shouldDirty: true });
        setValue(`days.${i}.returning`, source.returning, { shouldDirty: true, shouldValidate: true });
      }
    });
  }

  const weekError = errors.days?.root?.message ?? errors.days?.message;

  return (
    <section className="rounded-2xl border border-line bg-surface" aria-labelledby="week-title">
      <header className="flex flex-col gap-3 p-5 pb-4 sm:flex-row sm:items-center sm:justify-between sm:p-6 sm:pb-4">
        <div>
          <h2 id="week-title" className="font-medium text-ink">
            Your week
          </h2>
          <p className="mt-0.5 text-sm text-ink-soft">
            Saturday to Thursday · <span className="time">{activeCount}</span> class{" "}
            {activeCount === 1 ? "day" : "days"}
          </p>
        </div>
        {activeCount > 1 && (
          <button
            type="button"
            onClick={copyFirstToAll}
            className="inline-flex h-9 items-center gap-2 self-start rounded-lg border border-line-strong px-3 text-sm text-ink-soft transition-colors hover:bg-surface-2 hover:text-ink"
          >
            <Copy className="size-4" strokeWidth={1.5} aria-hidden /> Same times every day
          </button>
        )}
      </header>

      {weekError ? (
        <p className="mx-5 mb-4 rounded-lg bg-danger-soft px-3 py-2 text-sm text-danger sm:mx-6" role="alert">
          {weekError}
        </p>
      ) : null}

      <ol>
        {days.map((d, i) => {
          const dayError = errors.days?.[i]?.going?.message;
          return (
            <li key={d.day} className="border-t border-line px-5 py-4 sm:px-6">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className={cn("font-medium", d.active ? "text-ink" : "text-muted")}>{DAY_LABEL[d.day]}</span>
                  {today === d.day && (
                    <span className="flex items-center gap-1.5 text-xs text-muted">
                      <span className="h-[3px] w-3 rounded-full bg-lime" aria-hidden /> Today
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-3">
                  <span className="hidden text-sm text-muted sm:inline">{d.active ? "Class" : "No class"}</span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={d.active}
                    aria-label={`I have class on ${DAY_LABEL[d.day]}`}
                    onClick={() => setValue(`days.${i}.active`, !d.active, { shouldDirty: true, shouldValidate: true })}
                    className={cn(
                      "relative h-6 w-10 rounded-full transition-colors duration-150",
                      d.active ? "bg-brand" : "bg-line-strong",
                    )}
                  >
                    <span
                      className={cn(
                        "absolute left-0.5 top-0.5 size-5 rounded-full bg-surface shadow-sm transition-transform duration-150 ease-out",
                        d.active && "translate-x-4",
                      )}
                    />
                  </button>
                </div>
              </div>

              {d.active && (
                <div className="mt-3 grid gap-3 md:grid-cols-2">
                  <TimeChoice
                    label="Going to University"
                    kind="going"
                    options={GOING_TIMES}
                    value={d.going}
                    onChange={(v) =>
                      setValue(`days.${i}.going`, v as DayValues["going"], { shouldDirty: true, shouldValidate: true })
                    }
                  />
                  <TimeChoice
                    label="Returning Home"
                    kind="returning"
                    options={RETURNING_TIMES}
                    value={d.returning}
                    onChange={(v) => {
                      setValue(`days.${i}.returning`, v as DayValues["returning"], { shouldDirty: true });
                      // Re-check the "at least one time" rule for this day.
                      setValue(`days.${i}.going`, getValues(`days.${i}.going`), { shouldValidate: true });
                    }}
                  />
                </div>
              )}
              {d.active && dayError && (
                <p className="mt-2 text-sm text-danger" role="alert">
                  {dayError}
                </p>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}

function TimeChoice({
  label,
  kind,
  options,
  value,
  onChange,
}: {
  label: string;
  kind: "going" | "returning";
  options: readonly string[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <fieldset>
      <legend className="mb-1.5 flex items-center gap-2 text-[13px] text-ink-soft">
        <RouteDot kind={kind} /> {label}
      </legend>
      <div className="flex flex-wrap gap-1" role="radiogroup" aria-label={label}>
        {options.map((t) => {
          const on = value === t;
          return (
            <button
              key={t}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => onChange(on ? "" : t)}
              className={cn(
                "time h-9 rounded-lg border px-2.5 text-[13px] transition-colors duration-150",
                on ? "border-ink bg-ink text-bg" : "border-line-strong bg-surface text-ink-soft hover:text-ink",
              )}
            >
              {formatTime(t)}
            </button>
          );
        })}
        <button
          type="button"
          role="radio"
          aria-checked={value === ""}
          onClick={() => onChange("")}
          className={cn(
            "h-9 rounded-lg px-2.5 text-[13px] transition-colors duration-150",
            value === "" ? "bg-surface-2 text-ink" : "text-muted hover:text-ink",
          )}
        >
          Not needed
        </button>
      </div>
    </fieldset>
  );
}
