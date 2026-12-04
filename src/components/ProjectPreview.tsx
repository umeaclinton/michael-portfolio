"use client";

import Image from "next/image";
import { ProjectItem } from "@/data/portfolio";

export function ProjectPreview({ project }: { project: ProjectItem }) {
  const { visualType, accentLabel, metricBadge, image } = project;

  if (image) {
    return (
      <div className="relative h-56 sm:h-64 w-full overflow-hidden rounded-t-2xl border-b border-ink-200 bg-black">
        <Image
          src={image}
          alt={`${project.title} live preview`}
          fill
          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />

        {/* Top & Bottom Dark Gradients for legibility and seamless blend */}
        <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/75 via-black/30 to-transparent pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black via-black/70 to-transparent pointer-events-none" />

        {/* Top Pills */}
        <div className="relative z-10 p-4 flex items-center justify-between gap-2">
          <span className="px-2.5 py-1 rounded-full bg-black/85 backdrop-blur-md border border-ink-200 font-mono text-[10px] tracking-[0.14em] uppercase text-ink-950">
            {project.role}
          </span>
          <span className="px-2.5 py-1 rounded-full bg-black/85 backdrop-blur-md border border-ink-200 font-mono text-[10px] tracking-[0.14em] text-flare">
            {project.year}
          </span>
        </div>

        {/* Bottom Meta Overlay */}
        <div className="absolute inset-x-0 bottom-0 z-10 px-4 pb-3 flex items-center justify-between gap-2 text-[10px] font-mono tracking-[0.12em] uppercase">
          <span className="text-ink-800 truncate">{accentLabel}</span>
          <span className="text-ink-950 shrink-0">{metricBadge}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-56 sm:h-64 w-full overflow-hidden rounded-t-2xl border-b border-ink-200 bg-black p-5 flex flex-col justify-between">
      <div
        className="absolute -right-10 -top-10 w-44 h-44 rounded-full opacity-15 blur-2xl pointer-events-none"
        style={{ background: "#f2681c" }}
      />

      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="px-2.5 py-1 rounded-full bg-black/90 backdrop-blur-md border border-ink-200 font-mono text-[10px] tracking-[0.14em] uppercase text-ink-900">
          {project.role}
        </span>
        <span className="px-2.5 py-1 rounded-full bg-black/90 backdrop-blur-md border border-ink-200 font-mono text-[10px] tracking-[0.14em] text-flare">
          {project.year}
        </span>
      </div>

      <div className="relative z-10 my-auto pt-3">
        {visualType === "umeafcn" && (
          <div className="rounded-lg border border-ink-200 bg-ink-50 p-4 font-mono text-[11px] space-y-2">
            <div className="flex justify-between">
              <span className="text-ink-950">umeafcnhub.online</span>
              <span className="text-emerald-400">10,000+ USERS</span>
            </div>
            <div className="text-ink-800">Opportunity DB · Telegram Bot · X Auto-Dispatch</div>
          </div>
        )}
      </div>

      <div className="relative z-10 flex items-center justify-between text-[10px] font-mono tracking-[0.14em] uppercase text-ink-600">
        <span>{accentLabel}</span>
        <span className="text-ink-900">{metricBadge}</span>
      </div>
    </div>
  );
}
