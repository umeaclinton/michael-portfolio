"use client";

import Image from "next/image";
import { SectionHeader } from "./SectionHeader";

interface BeyondPhoto {
  src: string;
  alt: string;
  aspect: "portrait" | "landscape";
}

const ROW_ONE: BeyondPhoto[] = [
  { src: "/images/beyond/beyond_11_beach.jpg", alt: "Walking along the shoreline at golden hour", aspect: "portrait" },
  { src: "/images/beyond/beyond_01_dinner.jpg", alt: "Evening dinner table", aspect: "landscape" },
  { src: "/images/beyond/beyond_02_gallery.jpg", alt: "Contemporary art gallery visit", aspect: "portrait" },
  { src: "/images/beyond/beyond_05_desk.jpg", alt: "Late-night minimalist desk setup", aspect: "landscape" },
  { src: "/images/beyond/beyond_03_rooftop.jpg", alt: "Rooftop evening in the city", aspect: "portrait" },
  { src: "/images/beyond/beyond_04_boat.jpg", alt: "Sunset boat ride across calm water", aspect: "portrait" },
];

const ROW_TWO: BeyondPhoto[] = [
  { src: "/images/beyond/beyond_06_street.jpg", alt: "Afternoon walk past concrete and palms", aspect: "portrait" },
  { src: "/images/beyond/beyond_08_art.jpg", alt: "Minimalist terracotta sculpture in sunlight", aspect: "portrait" },
  { src: "/images/beyond/beyond_07_lounge.jpg", alt: "Travel lounge before a flight", aspect: "portrait" },
  { src: "/images/beyond/beyond_01_dinner.jpg", alt: "Candlelit dinner plates", aspect: "landscape" },
  { src: "/images/beyond/beyond_09_orange_wall.jpg", alt: "Patterned shirt against orange wall", aspect: "portrait" },
  { src: "/images/beyond/beyond_10_senator.jpg", alt: "Classic black Senator attire", aspect: "portrait" },
];

function MarqueeRow({
  photos,
  reverse = false,
}: {
  photos: BeyondPhoto[];
  reverse?: boolean;
}) {
  const loop = [...photos, ...photos];

  return (
    <div className="w-full overflow-hidden py-2">
      <div
        className={`flex w-max gap-5 sm:gap-6 ${
          reverse ? "animate-marquee-reverse-slow" : "animate-marquee-slow"
        } hover:[animation-play-state:paused]`}
      >
        {loop.map((photo, idx) => (
          <div
            key={`${photo.src}-${idx}`}
            className={`group relative shrink-0 h-[240px] sm:h-[288px] lg:h-[315px] rounded-2xl overflow-hidden bg-ink-50 border border-ink-200/60 ${
              photo.aspect === "landscape"
                ? "w-[320px] sm:w-[384px] lg:w-[420px]"
                : "w-[180px] sm:w-[216px] lg:w-[236px]"
            }`}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export function BeyondWorkSection() {
  return (
    <section id="beyond" className="py-20 md:py-28 border-t border-ink-200">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeader index="07" label="BEYOND THE WORK">
          Life outside the{" "}
          <span className="font-serif italic font-normal text-flare">terminal.</span>
        </SectionHeader>
      </div>

      {/* Full-bleed dual-row gallery */}
      <div className="w-full space-y-2 sm:space-y-3">
        <MarqueeRow photos={ROW_ONE} />
        <MarqueeRow photos={ROW_TWO} reverse />
      </div>
    </section>
  );
}
