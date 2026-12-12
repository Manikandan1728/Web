"use client";

import { useState } from "react";
import { Film, Play } from "lucide-react";
import type { RealVideoAsset } from "@/data/images";
import { SiteVideoPlayer } from "./SiteVideoPlayer";

interface WatchItWorkSectionProps {
  videos: RealVideoAsset[];
}

export function WatchItWorkSection({ videos }: WatchItWorkSectionProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  if (videos.length === 0) return null;

  const active = videos[selectedIndex] || videos[0];

  return (
    <div className="space-y-6">
      {/* Main Video Frame (landscape <= 848px, portrait centered phone-style <= 360px) */}
      <div className="flex flex-col items-center">
        <div
          className={
            active.orientation === "portrait"
              ? "w-full max-w-[360px] rounded-2xl border border-border bg-surface p-2.5 shadow-md"
              : "w-full max-w-[848px] rounded-2xl border border-border bg-surface p-2.5 shadow-md"
          }
        >
          <SiteVideoPlayer
            key={active.src}
            src={active.src}
            poster={active.poster}
            title={active.title}
            orientation={active.orientation}
            className={active.orientation === "landscape" ? "max-w-[848px]" : ""}
          />
          <p className="px-2 pt-2.5 pb-1 text-center text-sm font-semibold text-ink">
            {active.title}
          </p>
        </div>
      </div>

      {/* Thumbnail Switcher Row */}
      {videos.length > 1 && (
        <div
          role="tablist"
          aria-label="Select HUMIFOGG video"
          className="mx-auto grid max-w-3xl gap-3 sm:grid-cols-3"
        >
          {videos.map((video, idx) => {
            const selected = idx === selectedIndex;
            return (
              <button
                key={video.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setSelectedIndex(idx)}
                className={`group flex items-center gap-3 rounded-2xl border p-2.5 text-left transition active:scale-[0.98] ${
                  selected
                    ? "border-primary bg-mist shadow-sm"
                    : "border-border bg-surface hover:border-primary/50 hover:bg-subtle"
                }`}
              >
                <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-xl bg-ink">
                  {video.poster ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={video.poster}
                      alt=""
                      aria-hidden="true"
                      className="h-full w-full object-cover transition duration-200 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-surface">
                      <Film className="h-5 w-5" aria-hidden="true" />
                    </div>
                  )}
                  <span className="absolute inset-0 flex items-center justify-center bg-ink/25">
                    <Play className="h-4 w-4 fill-white text-white" aria-hidden="true" />
                  </span>
                </div>
                <div className="min-w-0">
                  <span className="block text-[11px] font-semibold uppercase tracking-wider text-primary">
                    {video.orientation === "portrait" ? "Portrait Clip" : "Mill Video"}
                  </span>
                  <span className="mt-0.5 line-clamp-2 block text-xs font-semibold text-ink">
                    {video.title}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
