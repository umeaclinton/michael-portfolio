"use client";

import { ProjectItem } from "@/data/portfolio";

export function ProjectPreview({ project }: { project: ProjectItem }) {
  const { visualType, accentLabel, metricBadge } = project;

  return (
    <div className="relative h-52 sm:h-56 w-full overflow-hidden rounded-t-2xl border-b border-ink-200 bg-black p-5 flex flex-col justify-between">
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
        {visualType === "admos" && (
          <div className="grid grid-cols-3 gap-2 font-mono text-[10px]">
            <div className="rounded-lg border border-ink-200 bg-ink-50 p-2.5">
              <div className="text-ink-600 mb-1">WEB</div>
              <div className="text-ink-950 font-semibold">Next.js 14</div>
              <div className="text-emerald-400 mt-1">● Live</div>
            </div>
            <div className="rounded-lg border border-flare/40 bg-flare/10 p-2.5">
              <div className="text-flare mb-1">API</div>
              <div className="text-ink-950 font-semibold">Socket.io</div>
              <div className="text-ink-800 mt-1">Kobo Ledger</div>
            </div>
            <div className="rounded-lg border border-ink-200 bg-ink-50 p-2.5">
              <div className="text-ink-600 mb-1">OPS</div>
              <div className="text-ink-950 font-semibold">RBAC Admin</div>
              <div className="text-ink-800 mt-1">4-PIN Dispatch</div>
            </div>
          </div>
        )}

        {visualType === "umeafx" && (
          <div className="rounded-lg border border-ink-200 bg-ink-50 p-3 font-mono text-[10px] space-y-1.5">
            <div className="flex justify-between text-ink-800">
              <span>UmeaLabs_VOL10_QuadDesk_EA.ex5</span>
              <span className="text-emerald-400">v2.60</span>
            </div>
            <div className="flex items-center gap-2 text-ink-600">
              <span className="px-1.5 py-0.5 rounded bg-ink-100 text-ink-950">DESK 1: 4H</span>
              <span className="px-1.5 py-0.5 rounded bg-ink-100 text-ink-950">DESK 2: M15</span>
              <span className="px-1.5 py-0.5 rounded bg-flare/20 text-flare">COPIER: 100ms</span>
            </div>
          </div>
        )}

        {visualType === "oddsiq" && (
          <div className="rounded-lg border border-ink-200 bg-ink-50 p-3 font-mono text-[10px] space-y-1.5">
            <div className="flex justify-between items-center">
              <span className="text-ink-950">POST /api/v1/predictions</span>
              <span className="text-emerald-400">48/48 PASS</span>
            </div>
            <div className="flex gap-2 text-ink-800">
              <span>Dixon-Coles</span>
              <span className="text-flare">·</span>
              <span>GDELT 2.0</span>
              <span className="text-flare">·</span>
              <span>18 MCP Tools</span>
            </div>
          </div>
        )}

        {visualType === "warabio" && (
          <div className="rounded-lg border border-ink-200 bg-ink-50 p-3 font-mono text-[10px] space-y-1.5">
            <div className="flex justify-between">
              <span className="text-ink-950">DOI: 10.5281/zenodo.23285202</span>
              <span className="text-flare">OPEN ACCESS</span>
            </div>
            <div className="text-ink-800">40 Pathogen Surveillance Records · Scholar Indexed</div>
          </div>
        )}

        {visualType === "media" && (
          <div className="rounded-lg border border-ink-200 bg-ink-50 p-3 font-mono text-[10px] space-y-1.5">
            <div className="flex justify-between">
              <span className="text-ink-950">BCC 3D CGI + Stateside Essay</span>
              <span className="text-flare">AUTOMATED</span>
            </div>
            <div className="text-ink-800">32 Edge Profiles · Veo 3.1 · Whisper · FFmpeg</div>
          </div>
        )}

        {visualType === "umeafcn" && (
          <div className="rounded-lg border border-ink-200 bg-ink-50 p-3 font-mono text-[10px] space-y-1.5">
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
