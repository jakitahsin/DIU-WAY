"use client";

import { Check, Plus } from "lucide-react";
import { useMemo, useState } from "react";
import { useFormContext, useWatch } from "react-hook-form";
import type { Department } from "@/lib/types";
import { OTHER_DEPARTMENT, type ScheduleFormValues } from "@/lib/validation";
import { cn } from "@/lib/cn";

/** Mirrors the SQL normalize_department() so duplicates are caught early. */
function normalize(name: string) {
  return name
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9 ]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const inputBase =
  "h-11 w-full rounded-[10px] border bg-surface px-3 text-[15px] text-ink outline-none transition-colors duration-150 placeholder:text-muted";

export function ProfileForm({ departments }: { departments: Department[] }) {
  const {
    register,
    setValue,
    control,
    formState: { errors },
  } = useFormContext<ScheduleFormValues>();
  const departmentId = useWatch({ control, name: "department_id" });
  const custom = useWatch({ control, name: "custom_department" });
  const [focused, setFocused] = useState(false);

  const preset = departments.filter((d) => !d.is_custom);
  const selectedCustom = departments.find((d) => d.is_custom && d.id === departmentId);
  const options = selectedCustom ? [...preset, selectedCustom] : preset;
  const isOther = departmentId === OTHER_DEPARTMENT;

  const suggestions = useMemo(() => {
    const q = normalize(custom ?? "");
    if (!q) return departments.filter((d) => d.is_custom).slice(0, 8);
    return departments
      .filter((d) => normalize(d.name).includes(q) || (d.long_name && normalize(d.long_name).includes(q)))
      .slice(0, 8);
  }, [custom, departments]);

  const exact = useMemo(() => {
    const q = normalize(custom ?? "");
    return q
      ? departments.find((d) => normalize(d.name) === q || (d.long_name && normalize(d.long_name) === q))
      : undefined;
  }, [custom, departments]);

  function pick(id: string) {
    setValue("department_id", id, { shouldValidate: true, shouldDirty: true });
    if (id !== OTHER_DEPARTMENT) setValue("custom_department", "", { shouldDirty: true });
  }

  const customField = register("custom_department");

  return (
    <section className="rounded-2xl border border-line bg-surface p-5 sm:p-6" aria-labelledby="profile-title">
      <h2 id="profile-title" className="font-medium text-ink">
        About you
      </h2>
      <p className="mt-0.5 text-sm text-ink-soft">How your name shows on the board</p>

      <div className="mt-6 space-y-6">
        <div>
          <label htmlFor="full_name" className="mb-1.5 block text-sm text-ink-soft">
            Full name
          </label>
          <input
            id="full_name"
            autoComplete="name"
            placeholder="Jaki Tahsin"
            aria-invalid={Boolean(errors.full_name)}
            aria-describedby={errors.full_name ? "full_name-error" : undefined}
            {...register("full_name")}
            className={cn(inputBase, errors.full_name ? "border-danger" : "border-line-strong focus:border-brand")}
          />
          {errors.full_name && (
            <p id="full_name-error" className="mt-1.5 text-sm text-danger">
              {errors.full_name.message}
            </p>
          )}
        </div>

        <fieldset>
          <legend className="mb-1.5 text-sm text-ink-soft">Department</legend>
          <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label="Department">
            {options.map((d) => {
              const on = departmentId === d.id;
              return (
                <button
                  key={d.id}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  onClick={() => pick(d.id)}
                  title={d.long_name ?? d.name}
                  className={cn(
                    "inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-sm transition-colors duration-150",
                    on
                      ? "border-ink bg-ink font-medium text-bg"
                      : "border-line-strong bg-surface text-ink-soft hover:text-ink",
                  )}
                >
                  {on && <Check className="size-4" strokeWidth={1.5} aria-hidden />}
                  {d.name}
                </button>
              );
            })}
            <button
              type="button"
              role="radio"
              aria-checked={isOther}
              onClick={() => pick(OTHER_DEPARTMENT)}
              className={cn(
                "inline-flex h-9 items-center gap-1.5 rounded-lg border border-dashed px-3 text-sm transition-colors duration-150",
                isOther ? "border-ink text-ink" : "border-line-strong text-ink-soft hover:text-ink",
              )}
            >
              <Plus className="size-4" strokeWidth={1.5} aria-hidden /> Other department
            </button>
          </div>
          {errors.department_id && <p className="mt-1.5 text-sm text-danger">{errors.department_id.message}</p>}

          {isOther && (
            <div className="mt-4">
              <label htmlFor="custom_department" className="mb-1.5 block text-sm text-ink-soft">
                Department name
              </label>
              <input
                id="custom_department"
                placeholder="Civil Engineering, EEE, BBA"
                autoComplete="off"
                aria-invalid={Boolean(errors.custom_department)}
                {...customField}
                onFocus={() => setFocused(true)}
                onBlur={(e) => {
                  customField.onBlur(e);
                  setTimeout(() => setFocused(false), 150);
                }}
                className={cn(inputBase, errors.custom_department ? "border-danger" : "border-line-strong focus:border-brand")}
              />
              {errors.custom_department && (
                <p className="mt-1.5 text-sm text-danger">{errors.custom_department.message}</p>
              )}

              {exact ? (
                <p className="mt-2 text-sm text-ink-soft">
                  {exact.name} is already on the list ·{" "}
                  <button type="button" onClick={() => pick(exact.id)} className="font-medium text-brand hover:text-brand-strong">
                    Use it
                  </button>
                </p>
              ) : custom && custom.trim().length >= 2 ? (
                <p className="mt-2 text-sm text-muted">
                  {custom.trim().replace(/\s+/g, " ")} will be added to the list for everyone
                </p>
              ) : null}

              {focused && suggestions.length > 0 && !exact && (
                <div className="mt-3">
                  <p className="mb-1.5 text-[13px] text-muted">{custom ? "Similar departments" : "Added by friends"}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {suggestions.map((d) => (
                      <button
                        key={d.id}
                        type="button"
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => pick(d.id)}
                        className="h-8 rounded-lg border border-line-strong px-2.5 text-sm text-ink-soft transition-colors hover:bg-surface-2 hover:text-ink"
                      >
                        {d.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </fieldset>
      </div>
    </section>
  );
}
