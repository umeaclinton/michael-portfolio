"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Film,
  Layers,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  Check,
  Copy,
  Play,
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";
import {
  BRAND_CASE_STUDIES,
  CREATIVE_INTRO,
  MONOCHROME_LOGOMARKS,
  SOCIAL_FLYERS,
  VIDEO_PRODUCTIONS,
  VideoProduction,
} from "@/data/creative";

type TabId = "video" | "branding" | "flyers";

const TABS: { id: TabId; index: string; label: string; count: string }[] = [
  { id: "video", index: "01", label: "AI Video & Reels", count: "10" },
  { id: "branding", index: "02", label: "Brand Identity & Logos", count: "5 + 7" },
  { id: "flyers", index: "03", label: "Flyers & Graphics", count: "14" },
];

export function CreativeShowcase() {
  const [activeTab, setActiveTab] = useState<TabId>("video");
  const [activeBrandId, setActiveBrandId] = useState<string>(BRAND_CASE_STUDIES[0].id);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  // Flyers standalone flip/swipe index
  const [flyerIndex, setFlyerIndex] = useState<number>(0);
  const [flyerDirection, setFlyerDirection] = useState<number>(1);
  const [flyerLightboxOpen, setFlyerLightboxOpen] = useState<boolean>(false);

  // Generic image lightbox (for brand guideline boards)
  const [zoomImage, setZoomImage] = useState<{ src: string; title: string } | null>(null);

  // Theater modal for video
  const [theaterVideo, setTheaterVideo] = useState<VideoProduction | null>(null);

  const activeBrand =
    BRAND_CASE_STUDIES.find((b) => b.id === activeBrandId) || BRAND_CASE_STUDIES[0];

  const handleCopyHex = (hex: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(hex).catch(() => {});
    }
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 1500);
  };

  const nextFlyer = useCallback(() => {
    setFlyerDirection(1);
    setFlyerIndex((prev) => (prev + 1) % SOCIAL_FLYERS.length);
  }, []);

  const prevFlyer = useCallback(() => {
    setFlyerDirection(-1);
    setFlyerIndex((prev) => (prev - 1 + SOCIAL_FLYERS.length) % SOCIAL_FLYERS.length);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setFlyerLightboxOpen(false);
        setZoomImage(null);
        setTheaterVideo(null);
      }
      if (activeTab === "flyers" || flyerLightboxOpen) {
        if (e.key === "ArrowRight") nextFlyer();
        if (e.key === "ArrowLeft") prevFlyer();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeTab, flyerLightboxOpen, nextFlyer, prevFlyer]);

  const currentFlyer = SOCIAL_FLYERS[flyerIndex];

  return (
    <div className="space-y-10">
      {/* Interactive Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2.5 p-1.5 rounded-2xl border border-ink-200 bg-ink-50 w-fit">
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl font-mono text-xs tracking-[0.12em] uppercase transition-all ${
                isActive
                  ? "bg-flare text-white shadow-lg"
                  : "text-ink-800 hover:text-ink-950 hover:bg-black/60"
              }`}
            >
              <span className={isActive ? "text-white/90" : "text-flare"}>{tab.index}</span>
              <span>{tab.label}</span>
              <span
                className={`px-1.5 py-0.5 rounded-md text-[10px] ${
                  isActive ? "bg-black/25 text-white" : "bg-black text-ink-600 border border-ink-200"
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: END-TO-END AI VIDEO & SHORT-FORM PRODUCTION */}
      {activeTab === "video" && (
        <div className="space-y-10">
          {/* Workflow & Tool Stack Card */}
          <div className="rounded-2xl border border-ink-200 bg-ink-50 p-6 sm:p-8 space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-2 max-w-2xl">
                <div className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] uppercase text-flare">
                  <Film className="w-3.5 h-3.5" /> FEATURED CLIENT: BCC (HEALTH &amp; HUMAN-BODY SCIENCE)
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink-950">
                  End-to-End AI Video &amp; Short-Form Production
                </h3>
                <p className="text-sm sm:text-base text-ink-800 leading-relaxed">
                  Full production ownership across TikTok, Instagram Reels, and YouTube: from
                  scripting and 3-second opening hooks, through AI visual/scene generation and
                  voiceover, to final CapCut editing, dynamic captions, pacing, and sound design.
                </p>
              </div>

              <div className="flex flex-wrap gap-2 lg:max-w-xs lg:justify-end">
                {CREATIVE_INTRO.toolStack.map((tool) => (
                  <span
                    key={tool}
                    className="px-3 py-1.5 rounded-full border border-ink-200 bg-black font-mono text-[11px] text-ink-900"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-ink-200">
              {CREATIVE_INTRO.pipelineSteps.map((item, idx) => (
                <div
                  key={item.step}
                  className="rounded-xl border border-ink-200 bg-black p-4 space-y-1.5 relative"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] text-flare tracking-[0.16em]">
                      STEP {item.step}
                    </span>
                    {idx < 2 && (
                      <ArrowRight className="hidden md:block w-3.5 h-3.5 text-ink-600" />
                    )}
                  </div>
                  <div className="font-display text-base font-semibold text-ink-950">
                    {item.title}
                  </div>
                  <p className="text-xs text-ink-700 leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Playable Video Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {VIDEO_PRODUCTIONS.map((video, idx) => {
              const isFeaturedLong = idx === 0;
              return (
                <div
                  key={video.id}
                  className={`rounded-2xl border border-ink-200 bg-ink-50 overflow-hidden flex flex-col ${
                    isFeaturedLong ? "md:col-span-2" : ""
                  }`}
                >
                  <div className="relative bg-black border-b border-ink-200">
                    {video.videoSrc ? (
                      <video
                        controls
                        playsInline
                        preload="metadata"
                        poster={video.posterSrc}
                        className={`w-full bg-black object-contain ${
                          isFeaturedLong
                            ? "aspect-video max-h-[460px]"
                            : video.aspect === "vertical"
                            ? "aspect-[9/12] max-h-[420px]"
                            : "aspect-video max-h-[340px]"
                        }`}
                      >
                        <source src={video.videoSrc} type="video/mp4" />
                        Your browser does not support HTML5 video playback.
                      </video>
                    ) : (
                      <div className="aspect-video flex flex-col items-center justify-center p-8 text-center space-y-2">
                        <Play className="w-8 h-8 text-flare" />
                        <div className="font-mono text-xs text-ink-700">
                          {video.placeholderNote || "Video preview slot ready"}
                        </div>
                      </div>
                    )}

                    <div className="absolute top-3 left-3 flex items-center gap-2 pointer-events-none">
                      <span className="px-2.5 py-1 rounded-full bg-black/85 border border-ink-200 font-mono text-[10px] tracking-[0.14em] uppercase text-flare">
                        {video.format}
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-black/85 border border-ink-200 font-mono text-[10px] text-ink-950">
                        {video.duration}
                      </span>
                    </div>

                    {video.videoSrc && (
                      <button
                        type="button"
                        onClick={() => setTheaterVideo(video)}
                        title="Open in theater player"
                        className="absolute top-3 right-3 p-2 rounded-full bg-black/85 border border-ink-200 text-ink-900 hover:text-flare hover:border-flare transition-colors"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="font-mono text-[11px] tracking-[0.14em] uppercase text-ink-600">
                        {video.client}
                      </div>
                      <h4 className="font-display text-lg sm:text-xl font-semibold text-ink-950">
                        {video.title}
                      </h4>
                      <p className="text-sm text-ink-800 leading-relaxed">
                        {video.workflowSummary}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      <div className="flex flex-wrap gap-1.5">
                        {video.topics.map((topic) => (
                          <span
                            key={topic}
                            className="px-2.5 py-1 rounded-full border border-ink-200 bg-black font-mono text-[10px] text-ink-800"
                          >
                            {topic}
                          </span>
                        ))}
                      </div>

                      {video.externalUrl && (
                        <a
                          href={video.externalUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-flare/50 bg-flare/10 hover:bg-flare text-flare hover:text-white font-mono text-[10px] tracking-[0.12em] uppercase transition-colors shrink-0"
                        >
                          {video.externalLabel || "Watch on TikTok"} <ArrowUpRight className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: BRAND IDENTITY & LOGO SYSTEMS */}
      {activeTab === "branding" && (
        <div className="space-y-12">
          {/* 5 Full Brand Case Studies */}
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] uppercase text-flare">
                  <Layers className="w-3.5 h-3.5" /> 5 FULL BRAND IDENTITY CASE STUDIES
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink-950 mt-1">
                  80mm Grids, Color Systems &amp; Real-World Mockups
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {BRAND_CASE_STUDIES.map((brand) => {
                  const selected = brand.id === activeBrand.id;
                  return (
                    <button
                      key={brand.id}
                      type="button"
                      onClick={() => setActiveBrandId(brand.id)}
                      className={`px-3.5 py-2 rounded-full font-mono text-[11px] tracking-[0.1em] uppercase border transition-colors ${
                        selected
                          ? "bg-flare text-white border-flare"
                          : "bg-ink-50 text-ink-800 border-ink-200 hover:border-ink-400 hover:text-ink-950"
                      }`}
                    >
                      {brand.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Brand Case Study Panel */}
            <div className="rounded-2xl border border-ink-200 bg-ink-50 p-6 sm:p-8 space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5 space-y-6">
                  <div className="space-y-2">
                    <span className="inline-block px-3 py-1 rounded-full border border-flare/40 bg-flare/10 font-mono text-[11px] tracking-[0.14em] uppercase text-flare">
                      {activeBrand.industry}
                    </span>
                    <h4 className="font-display text-3xl font-bold text-ink-950">
                      {activeBrand.name}
                    </h4>
                    <div className="font-serif italic text-lg text-ink-700">
                      {activeBrand.tagline}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="font-mono text-[11px] tracking-[0.16em] uppercase text-ink-600">
                      CONCEPT STORY
                    </div>
                    <p className="text-sm sm:text-base text-ink-800 leading-relaxed">
                      {activeBrand.conceptStory}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <div className="font-mono text-[11px] tracking-[0.16em] uppercase text-ink-600">
                      CONSTRUCTION &amp; SYSTEM NOTES
                    </div>
                    <ul className="space-y-1.5">
                      {activeBrand.gridNotes.map((note) => (
                        <li
                          key={note}
                          className="text-sm text-ink-800 flex items-start gap-2"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-flare mt-2 shrink-0" />
                          <span>{note}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Hex Color Swatches */}
                  <div className="space-y-2.5">
                    <div className="font-mono text-[11px] tracking-[0.16em] uppercase text-ink-600">
                      COLOR PALETTE (CLICK TO COPY HEX)
                    </div>
                    <div className="grid grid-cols-2 gap-2.5">
                      {activeBrand.colors.map((c) => (
                        <button
                          key={c.hex + c.name}
                          type="button"
                          onClick={() => handleCopyHex(c.hex)}
                          className="flex items-center gap-3 p-2.5 rounded-xl border border-ink-200 bg-black hover:border-flare/60 transition-colors text-left"
                        >
                          <span
                            className="w-9 h-9 rounded-lg border border-ink-300 shrink-0"
                            style={{ backgroundColor: c.hex }}
                          />
                          <div className="min-w-0 flex-1">
                            <div className="text-xs font-semibold text-ink-950 truncate">
                              {c.name}
                            </div>
                            <div className="font-mono text-[10px] text-ink-700 flex items-center gap-1">
                              <span>{c.hex}</span>
                              {copiedHex === c.hex ? (
                                <Check className="w-3 h-3 text-emerald-400" />
                              ) : (
                                <Copy className="w-2.5 h-2.5 text-ink-600" />
                              )}
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Applications */}
                  <div className="space-y-2">
                    <div className="font-mono text-[11px] tracking-[0.16em] uppercase text-ink-600">
                      REAL-WORLD APPLICATIONS
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {activeBrand.applications.map((app) => (
                        <span
                          key={app}
                          className="px-2.5 py-1 rounded-full border border-ink-200 bg-black font-mono text-[10px] text-ink-800"
                        >
                          {app}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Extracted Brand Guideline & Mockup Boards */}
                <div className="lg:col-span-7 space-y-4">
                  {activeBrand.boardImages.map((src, i) => (
                    <div
                      key={src}
                      className="group relative rounded-2xl overflow-hidden border border-ink-200 bg-white cursor-pointer"
                      onClick={() =>
                        setZoomImage({
                          src,
                          title: `${activeBrand.name} - Brand Identity Board ${
                            activeBrand.boardImages.length > 1 ? i + 1 : ""
                          }`.trim(),
                        })
                      }
                    >
                      <Image
                        src={src}
                        alt={`${activeBrand.name} brand identity guideline`}
                        width={1600}
                        height={2000}
                        className="w-full h-auto object-contain"
                      />
                      <div className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/85 border border-ink-200 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-950 group-hover:border-flare group-hover:text-flare transition-colors">
                        <Maximize2 className="w-3 h-3" /> Zoom Board
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Monochrome Logomarks Grid (7 Marks) */}
          <div className="space-y-5">
            <div>
              <div className="font-mono text-[11px] tracking-[0.18em] uppercase text-flare">
                MONOCHROME LOGOMARKS COLLECTION
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink-950 mt-1">
                7 Additional Commissioned &amp; Concept Marks
              </h3>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {MONOCHROME_LOGOMARKS.map((logo) => (
                <div
                  key={logo.id}
                  onClick={() => setZoomImage({ src: logo.imageSrc, title: `${logo.name} (${logo.category})` })}
                  className="group rounded-2xl border border-ink-200 bg-ink-50 hover:border-flare/60 transition-all overflow-hidden cursor-pointer flex flex-col"
                >
                  <div
                    className={`aspect-[4/3] w-full flex items-center justify-center p-5 ${
                      logo.lightBg ? "bg-white" : "bg-black"
                    }`}
                  >
                    <Image
                      src={logo.imageSrc}
                      alt={logo.name}
                      width={600}
                      height={450}
                      className={`max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105 ${
                        logo.lightBg ? "grayscale contrast-125" : ""
                      }`}
                    />
                  </div>
                  <div className="p-4 border-t border-ink-200 flex items-center justify-between gap-2">
                    <div>
                      <div className="font-display text-sm font-semibold text-ink-950">
                        {logo.name}
                      </div>
                      <div className="font-mono text-[10px] tracking-[0.1em] uppercase text-ink-600">
                        {logo.category}
                      </div>
                    </div>
                    <Maximize2 className="w-3.5 h-3.5 text-ink-600 group-hover:text-flare shrink-0" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: SOCIAL MEDIA MARKETING FLYERS & INFOGRAPHICS (STANDALONE FLIP/SWIPE) */}
      {activeTab === "flyers" && (
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] uppercase text-flare">
                <Sparkles className="w-3.5 h-3.5" /> SOCIAL MEDIA FLYERS &amp; INFOGRAPHICS
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink-950 mt-1">
                Swipe or Flip Through Each Campaign Graphic
              </h3>
              <p className="text-sm text-ink-700 mt-1">
                Drag left or right, use the arrow buttons, or press keyboard arrows to flip through each standalone design.
              </p>
            </div>

            <div className="font-mono text-xs text-ink-800 px-3.5 py-2 rounded-full border border-ink-200 bg-ink-50 w-fit">
              {flyerIndex + 1} / {SOCIAL_FLYERS.length}
            </div>
          </div>

          {/* Standalone Single-Flyer Flip / Swipe Stage */}
          <div className="rounded-3xl border border-ink-200 bg-ink-50 p-4 sm:p-8 space-y-6">
            <div className="relative flex items-center justify-center min-h-[420px] sm:min-h-[540px] bg-black rounded-2xl border border-ink-200 overflow-hidden px-12 sm:px-16 py-6">
              <button
                type="button"
                onClick={prevFlyer}
                aria-label="Previous flyer"
                className="absolute left-3 sm:left-5 z-10 p-3 rounded-full bg-black/90 border border-ink-200 text-ink-950 hover:border-flare hover:text-flare transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={currentFlyer.id}
                  initial={{ opacity: 0, x: flyerDirection * 70, scale: 0.97 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: flyerDirection * -70, scale: 0.97 }}
                  transition={{ duration: 0.28, ease: "easeOut" }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.25}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -50) nextFlyer();
                    else if (info.offset.x > 50) prevFlyer();
                  }}
                  className="cursor-grab active:cursor-grabbing flex items-center justify-center max-w-full"
                >
                  <Image
                    src={currentFlyer.imageSrc}
                    alt={currentFlyer.title}
                    width={900}
                    height={1100}
                    priority
                    className="max-h-[500px] w-auto object-contain rounded-xl shadow-2xl select-none pointer-events-none"
                  />
                </motion.div>
              </AnimatePresence>

              <button
                type="button"
                onClick={nextFlyer}
                aria-label="Next flyer"
                className="absolute right-3 sm:right-5 z-10 p-3 rounded-full bg-black/90 border border-ink-200 text-ink-950 hover:border-flare hover:text-flare transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() => setFlyerLightboxOpen(true)}
                aria-label="Open fullscreen lightbox"
                className="absolute top-3 right-3 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/90 border border-ink-200 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-900 hover:border-flare hover:text-flare transition-colors"
              >
                <Maximize2 className="w-3.5 h-3.5" /> Lightbox
              </button>
            </div>

            {/* Active Flyer Metadata */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-1">
              <div>
                <div className="font-mono text-[11px] tracking-[0.16em] uppercase text-flare">
                  {currentFlyer.category}
                </div>
                <h4 className="font-display text-xl font-semibold text-ink-950 mt-0.5">
                  {currentFlyer.title}
                </h4>
                <div className="text-xs text-ink-700">Client: {currentFlyer.client}</div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prevFlyer}
                  className="px-4 py-2 rounded-full border border-ink-200 bg-black hover:border-flare font-mono text-[11px] uppercase tracking-[0.12em] text-ink-900 transition-colors"
                >
                  Prev
                </button>
                <button
                  type="button"
                  onClick={nextFlyer}
                  className="px-4 py-2 rounded-full bg-flare hover:bg-flare-hover font-mono text-[11px] uppercase tracking-[0.12em] text-white transition-colors"
                >
                  Next
                </button>
              </div>
            </div>

            {/* Thumbnail Strip */}
            <div className="flex items-center gap-2.5 overflow-x-auto pb-1 pt-2 border-t border-ink-200">
              {SOCIAL_FLYERS.map((flyer, idx) => {
                const isSelected = idx === flyerIndex;
                return (
                  <button
                    key={flyer.id}
                    type="button"
                    onClick={() => {
                      setFlyerDirection(idx > flyerIndex ? 1 : -1);
                      setFlyerIndex(idx);
                    }}
                    className={`relative w-16 h-16 rounded-xl overflow-hidden border shrink-0 transition-all ${
                      isSelected
                        ? "border-flare ring-2 ring-flare/40 scale-105"
                        : "border-ink-200 opacity-60 hover:opacity-100"
                    }`}
                    title={flyer.title}
                  >
                    <Image
                      src={flyer.imageSrc}
                      alt={flyer.title}
                      fill
                      className="object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* FULLSCREEN FLYER LIGHTBOX */}
      {flyerLightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-8"
          onClick={() => setFlyerLightboxOpen(false)}
        >
          <div
            className="relative max-w-4xl w-full flex flex-col items-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full flex items-center justify-between text-ink-950">
              <div>
                <span className="font-mono text-xs text-flare mr-2">
                  {flyerIndex + 1}/{SOCIAL_FLYERS.length}
                </span>
                <span className="font-display font-semibold">{currentFlyer.title}</span>
              </div>
              <button
                type="button"
                onClick={() => setFlyerLightboxOpen(false)}
                className="p-2 rounded-full border border-ink-200 bg-ink-50 hover:border-flare text-ink-950"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative w-full flex items-center justify-center">
              <button
                type="button"
                onClick={prevFlyer}
                className="absolute left-0 sm:left-2 z-10 p-3 rounded-full bg-black/90 border border-ink-200 text-ink-950 hover:border-flare"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <Image
                src={currentFlyer.imageSrc}
                alt={currentFlyer.title}
                width={1200}
                height={1400}
                className="max-h-[78vh] w-auto object-contain rounded-xl"
              />
              <button
                type="button"
                onClick={nextFlyer}
                className="absolute right-0 sm:right-2 z-10 p-3 rounded-full bg-black/90 border border-ink-200 text-ink-950 hover:border-flare"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* BRAND BOARD / LOGOMARK LIGHTBOX */}
      {zoomImage && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={() => setZoomImage(null)}
        >
          <div
            className="relative max-w-5xl w-full max-h-[90vh] flex flex-col gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between text-ink-950">
              <span className="font-display font-semibold">{zoomImage.title}</span>
              <button
                type="button"
                onClick={() => setZoomImage(null)}
                className="p-2 rounded-full border border-ink-200 bg-ink-50 hover:border-flare text-ink-950"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="overflow-auto rounded-2xl border border-ink-200 bg-black flex justify-center p-2">
              <Image
                src={zoomImage.src}
                alt={zoomImage.title}
                width={1800}
                height={2200}
                className="max-h-[80vh] w-auto object-contain rounded-xl"
              />
            </div>
          </div>
        </div>
      )}

      {/* THEATER VIDEO MODAL */}
      {theaterVideo && theaterVideo.videoSrc && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={() => setTheaterVideo(null)}
        >
          <div
            className="relative max-w-5xl w-full flex flex-col gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between text-ink-950 gap-4">
              <div>
                <div className="font-mono text-[11px] uppercase text-flare">
                  {theaterVideo.format} · {theaterVideo.duration}
                </div>
                <div className="font-display text-lg font-semibold">{theaterVideo.title}</div>
              </div>
              <button
                type="button"
                onClick={() => setTheaterVideo(null)}
                className="p-2 rounded-full border border-ink-200 bg-ink-50 hover:border-flare text-ink-950 shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <video
              controls
              autoPlay
              playsInline
              poster={theaterVideo.posterSrc}
              className="w-full max-h-[78vh] rounded-2xl border border-ink-200 bg-black"
            >
              <source src={theaterVideo.videoSrc} type="video/mp4" />
            </video>
          </div>
        </div>
      )}
    </div>
  );
}
