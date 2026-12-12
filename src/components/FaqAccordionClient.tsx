import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/data/faq";

interface FaqAccordionClientProps {
  items: FaqItem[];
}

export function FaqAccordionClient({ items }: FaqAccordionClientProps) {
  return (
    <div className="space-y-3">
      {items.map((item, idx) => (
        <details
          key={item.id}
          name="faq"
          open={idx === 0}
          className="group overflow-hidden rounded-2xl border border-border bg-surface shadow-sm"
        >
          <summary className="flex min-h-[56px] w-full cursor-pointer list-none items-center justify-between gap-4 px-6 py-4 text-left text-base font-semibold text-ink transition hover:bg-mist/60 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary [&::-webkit-details-marker]:hidden">
            <span>{item.question}</span>
            <ChevronDown
              className="h-5 w-5 shrink-0 text-primary transition-transform group-open:rotate-180"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </summary>
          <div className="border-t border-border px-6 py-4 text-sm leading-relaxed text-body">
            {item.answer}
          </div>
        </details>
      ))}
    </div>
  );
}
