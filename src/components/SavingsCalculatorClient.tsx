"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Calculator, Info, RotateCcw, Zap } from "lucide-react";

const formatInr = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number.isFinite(value) ? value : 0);

const formatNumber = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 0,
  }).format(Number.isFinite(value) ? value : 0);

function parseAndClamp(
  raw: string,
  min: number,
  max: number,
  fallback: number,
  label: string
): { numeric: number; error?: string } {
  const trimmed = raw.trim();
  if (trimmed === "") {
    return { numeric: fallback, error: `${label} cannot be empty (using ${fallback} for preview).` };
  }
  const parsed = Number(trimmed);
  if (!Number.isFinite(parsed)) {
    return { numeric: fallback, error: `Enter a valid number for ${label.toLowerCase()}.` };
  }
  if (parsed < min || parsed > max) {
    return {
      numeric: Math.min(max, Math.max(min, parsed)),
      error: `${label} must be between ${min} and ${max}.`,
    };
  }
  return { numeric: parsed };
}

export function SavingsCalculatorClient() {
  const [loadRaw, setLoadRaw] = useState("45");
  const [hoursRaw, setHoursRaw] = useState("22");
  const [daysRaw, setDaysRaw] = useState("330");
  const [tariffRaw, setTariffRaw] = useState("7.5");
  const [savingPercent, setSavingPercent] = useState<number>(70);

  const validation = useMemo(() => {
    const load = parseAndClamp(loadRaw, 1, 2000, 45, "Connected load (kW)");
    const hours = parseAndClamp(hoursRaw, 1, 24, 22, "Running hours / day");
    const days = parseAndClamp(daysRaw, 1, 366, 330, "Operating days / year");
    const tariff = parseAndClamp(tariffRaw, 1, 20, 7.5, "Electricity tariff (₹/kWh)");
    return { load, hours, days, tariff };
  }, [loadRaw, hoursRaw, daysRaw, tariffRaw]);

  const results = useMemo(() => {
    const annualKwh =
      validation.load.numeric * validation.hours.numeric * validation.days.numeric;
    const currentAnnualCost = annualKwh * validation.tariff.numeric;
    const clampedPct = Math.max(30, Math.min(90, savingPercent));
    const savedKwh = annualKwh * (clampedPct / 100);
    const annualSavingInr = currentAnnualCost * (clampedPct / 100);

    return { annualKwh, currentAnnualCost, savedKwh, annualSavingInr };
  }, [validation, savingPercent]);

  const handleReset = () => {
    setLoadRaw("45");
    setHoursRaw("22");
    setDaysRaw("330");
    setTariffRaw("7.5");
    setSavingPercent(70);
  };

  const prefillMessage = `Power Savings Estimate:\n- Connected load: ${validation.load.numeric} kW\n- Schedule: ${validation.hours.numeric} hrs/day, ${validation.days.numeric} days/year\n- Tariff: ₹${validation.tariff.numeric}/kWh\n- Saving assumed: ${savingPercent}%\n- Est. annual saving: ${formatInr(
    results.annualSavingInr
  )} (${formatNumber(results.savedKwh)} kWh/year)\n\nPlease schedule a free site survey.`;

  const contactHref = `/contact/?interest=${encodeURIComponent(
    "Industrial Humidification"
  )}&message=${encodeURIComponent(prefillMessage)}`;

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Left: Inputs */}
      <div className="card-elevated p-6 sm:p-7 lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-mist text-primary">
              <Calculator className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            </div>
            <h3 className="text-xl font-bold text-ink">Power Savings Estimator</h3>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-ink transition hover:border-secondary hover:bg-mist hover:text-secondary"
          >
            <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="calc-load" className="block text-sm font-semibold text-ink">
              Connected Load (kW)
            </label>
            <input
              id="calc-load"
              type="number"
              min={1}
              max={2000}
              step={1}
              value={loadRaw}
              aria-invalid={Boolean(validation.load.error)}
              aria-describedby={validation.load.error ? "calc-load-err" : "calc-load-help"}
              onChange={(e) => setLoadRaw(e.target.value)}
              className={`mt-1.5 h-11 w-full rounded-xl border bg-surface px-3.5 text-sm text-ink ${
                validation.load.error ? "border-error" : "border-border"
              }`}
            />
            {validation.load.error ? (
              <p id="calc-load-err" className="mt-1 text-xs font-medium text-error">
                {validation.load.error}
              </p>
            ) : (
              <p id="calc-load-help" className="mt-1 text-xs text-body">
                1–2,000 kW
              </p>
            )}
          </div>

          <div>
            <label htmlFor="calc-hours" className="block text-sm font-semibold text-ink">
              Hours / Day
            </label>
            <input
              id="calc-hours"
              type="number"
              min={1}
              max={24}
              step={0.5}
              value={hoursRaw}
              aria-invalid={Boolean(validation.hours.error)}
              aria-describedby={validation.hours.error ? "calc-hours-err" : "calc-hours-help"}
              onChange={(e) => setHoursRaw(e.target.value)}
              className={`mt-1.5 h-11 w-full rounded-xl border bg-surface px-3.5 text-sm text-ink ${
                validation.hours.error ? "border-error" : "border-border"
              }`}
            />
            {validation.hours.error ? (
              <p id="calc-hours-err" className="mt-1 text-xs font-medium text-error">
                {validation.hours.error}
              </p>
            ) : (
              <p id="calc-hours-help" className="mt-1 text-xs text-body">
                1–24 hours
              </p>
            )}
          </div>

          <div>
            <label htmlFor="calc-days" className="block text-sm font-semibold text-ink">
              Days / Year
            </label>
            <input
              id="calc-days"
              type="number"
              min={1}
              max={366}
              step={1}
              value={daysRaw}
              aria-invalid={Boolean(validation.days.error)}
              aria-describedby={validation.days.error ? "calc-days-err" : "calc-days-help"}
              onChange={(e) => setDaysRaw(e.target.value)}
              className={`mt-1.5 h-11 w-full rounded-xl border bg-surface px-3.5 text-sm text-ink ${
                validation.days.error ? "border-error" : "border-border"
              }`}
            />
            {validation.days.error ? (
              <p id="calc-days-err" className="mt-1 text-xs font-medium text-error">
                {validation.days.error}
              </p>
            ) : (
              <p id="calc-days-help" className="mt-1 text-xs text-body">
                1–366 days
              </p>
            )}
          </div>

          <div>
            <label htmlFor="calc-tariff" className="block text-sm font-semibold text-ink">
              Tariff (₹ / kWh)
            </label>
            <input
              id="calc-tariff"
              type="number"
              min={1}
              max={20}
              step={0.1}
              value={tariffRaw}
              aria-invalid={Boolean(validation.tariff.error)}
              aria-describedby={validation.tariff.error ? "calc-tariff-err" : "calc-tariff-help"}
              onChange={(e) => setTariffRaw(e.target.value)}
              className={`mt-1.5 h-11 w-full rounded-xl border bg-surface px-3.5 text-sm text-ink ${
                validation.tariff.error ? "border-error" : "border-border"
              }`}
            />
            {validation.tariff.error ? (
              <p id="calc-tariff-err" className="mt-1 text-xs font-medium text-error">
                {validation.tariff.error}
              </p>
            ) : (
              <p id="calc-tariff-help" className="mt-1 text-xs text-body">
                ₹1–₹20 / unit
              </p>
            )}
          </div>
        </div>

        <div className="mt-5 rounded-xl border border-border bg-mist p-4">
          <div className="flex items-center justify-between">
            <label htmlFor="calc-saving" className="text-sm font-semibold text-ink">
              Saving Assumed (up to 90%)
            </label>
            <span className="rounded-lg bg-primary px-2.5 py-0.5 text-xs font-bold text-surface tabular-nums">
              {savingPercent}%
            </span>
          </div>
          <input
            id="calc-saving"
            type="range"
            min={30}
            max={90}
            step={5}
            value={savingPercent}
            onChange={(e) => setSavingPercent(Number(e.target.value))}
            className="mt-2.5 h-2 w-full cursor-pointer accent-primary"
          />
          <div className="mt-1.5 flex justify-between text-xs text-body">
            <span>30%</span>
            <span>70% typical</span>
            <span>Up to 90%</span>
          </div>
        </div>
      </div>

      {/* Right: Results */}
      <div className="flex flex-col justify-between rounded-2xl border border-border bg-mist p-6 sm:p-7 lg:col-span-5">
        <div className="space-y-4">
          <div className="rounded-xl border border-border bg-surface p-4">
            <p className="text-xs font-medium text-body">Current Annual Power Cost</p>
            <p className="mt-1 text-xl font-bold text-ink tabular-nums">
              {formatInr(results.currentAnnualCost)}
            </p>
            <p className="text-xs text-body tabular-nums">
              {formatNumber(results.annualKwh)} kWh / year
            </p>
          </div>

          <div className="rounded-xl border border-primary/30 bg-surface p-5 shadow-sm">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
              <Zap className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              <span>Estimated Annual Saving ({savingPercent}%)</span>
            </div>
            <p className="mt-1 text-3xl font-bold text-primary tabular-nums">
              {formatInr(results.annualSavingInr)}
            </p>
            <p className="mt-1 text-sm font-medium text-ink tabular-nums">
              {formatNumber(results.savedKwh)} kWh saved / year
            </p>
          </div>

          <div className="flex items-start gap-2 rounded-xl border border-border bg-surface p-3 text-xs leading-relaxed text-body">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-secondary" strokeWidth={1.75} aria-hidden="true" />
            <span>
              Indicative calculation only. Actual savings depend on ambient
              conditions, connected equipment, and maintenance — book a free
              site survey for exact figures.
            </span>
          </div>
        </div>

        <div className="mt-5">
          <Link
            href={contactHref}
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-surface transition hover:bg-primary-hover"
          >
            <span>Send Estimate &amp; Book Survey</span>
            <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
