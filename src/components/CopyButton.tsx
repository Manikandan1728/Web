"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyButtonProps {
  value: string;
  label?: string;
}

export function CopyButton({ value, label = "GSTIN" }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`Copy ${label} ${value}`}
      className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-surface px-3 text-xs font-semibold text-ink transition hover:border-primary hover:bg-mist hover:text-primary active:scale-95"
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-success" strokeWidth={2} aria-hidden="true" />
          <span className="text-success">Copied</span>
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5 text-primary" strokeWidth={1.75} aria-hidden="true" />
          <span>Copy</span>
        </>
      )}
    </button>
  );
}
