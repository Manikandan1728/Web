"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/config/site";
import {
  roCapacityFootnote,
  roCapacityModels,
  roSpecifications,
} from "@/data/ro-plants";

export function RoCapacityPicker() {
  const [selectedIndex, setSelectedIndex] = useState(2); // Default 500 L/h
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const selected = roCapacityModels[selectedIndex] || roCapacityModels[0];
  const whatsappMessage = `Hi, I am interested in a ${selected.value} L/h RO plant`;
  const contactHref = `/contact/?interest=RO+Plant&capacity=${encodeURIComponent(
    selected.value
  )}&message=${encodeURIComponent(whatsappMessage + ".")}`;

  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let nextIdx: number | null = null;
    if (e.key === "ArrowRight") nextIdx = (idx + 1) % roCapacityModels.length;
    else if (e.key === "ArrowLeft")
      nextIdx = (idx - 1 + roCapacityModels.length) % roCapacityModels.length;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = roCapacityModels.length - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      setSelectedIndex(nextIdx);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <div className="space-y-6">
      {/* Segmented Control */}
      <div
        role="tablist"
        aria-label="Select RO plant capacity"
        className="inline-flex max-w-full flex-wrap gap-2 rounded-2xl border border-border bg-subtle p-2"
      >
        {roCapacityModels.map((model, idx) => {
          const isSelected = idx === selectedIndex;
          return (
            <button
              key={model.value}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              type="button"
              role="tab"
              id={`capacity-tab-${model.value}`}
              aria-selected={isSelected}
              aria-controls="capacity-detail-panel"
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setSelectedIndex(idx)}
              onKeyDown={(e) => handleTabKeyDown(e, idx)}
              className={`min-h-[44px] rounded-xl px-4 py-2 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-primary ${
                isSelected
                  ? "bg-primary text-surface shadow-sm"
                  : "bg-surface text-ink hover:bg-mist hover:text-primary"
              }`}
            >
              {model.capacityLabel}
            </button>
          );
        })}
      </div>

      {/* Selected Capacity Panel */}
      <div
        id="capacity-detail-panel"
        role="tabpanel"
        aria-labelledby={`capacity-tab-${selected.value}`}
        className="card-elevated p-6 sm:p-8"
      >
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full bg-mist px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
              <span>{selected.segmentLabel} System</span>
            </div>
            <h3 className="mt-3 text-2xl font-bold text-ink sm:text-3xl">
              {selected.capacityLabel} Classic RO Plant
            </h3>
            <p className="mt-2 text-base text-body">
              <strong className="font-semibold text-ink">Typical use:</strong>{" "}
              {selected.typicalUse}
            </p>

            <dl className="mt-5 grid gap-3 sm:grid-cols-2">
              {roSpecifications.map((spec) => (
                <div
                  key={spec.parameter}
                  className="rounded-xl border border-border bg-subtle px-4 py-3"
                >
                  <dt className="text-xs font-semibold uppercase tracking-wider text-primary">
                    {spec.parameter}
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-ink">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-xs text-body">{roCapacityFootnote}</p>
          </div>

          <div className="flex flex-col gap-3 rounded-2xl border border-border bg-mist/60 p-6 lg:col-span-5">
            <div className="flex items-start gap-2.5 text-sm text-ink">
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span>
                Sized around your raw water TDS, hardness, and daily shift
                requirement.
              </span>
            </div>

            <a
              href={buildWhatsAppUrl(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-whatsapp px-5 text-sm font-semibold text-ink transition hover:brightness-95 active:scale-[0.98]"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
              <span>Request price for this capacity</span>
            </a>

            <Link
              href={contactHref}
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-surface transition hover:bg-primary-hover active:scale-[0.98]"
            >
              <span>Enquire via Form</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
