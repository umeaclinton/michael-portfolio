"use client";

import Image from "next/image";
import { SectionHeader } from "./SectionHeader";

interface BeyondPhoto {
  src: string;
  alt: string;
  aspect: "portrait" | "landscape";
}

const ROW_ONE: BeyondPhoto[] = [
  { src: "/images/beyond/beyond_12_gaming.webp", alt: "Relaxing in gaming chair under LED lights", aspect: "portrait" },
  { src: "/images/beyond/beyond_01_dinner.webp", alt: "Evening dinner table", aspect: "landscape" },
  { src: "/images/beyond/beyond_14_gym.webp", alt: "Gym training session", aspect: "portrait" },
  { src: "/images/beyond/beyond_02_gallery.webp", alt: "Contemporary art gallery visit", aspect: "portrait" },
  { src: "/images/beyond/beyond_05_desk.webp", alt: "Late-night minimalist desk setup", aspect: "landscape" },
  { src: "/images/beyond/beyond_03_garden.webp", alt: "Afternoon outdoors in garden", aspect: "portrait" },
  { src: "/images/beyond/beyond_13_campus.webp", alt: "Outdoors by mosaic facade", aspect: "portrait" },
  { src: "/images/beyond/beyond_04_boat.webp", alt: "Sunset boat ride across calm water", aspect: "portrait" },
];

const ROW_TWO: BeyondPhoto[] = [
  { src: "/images/beyond/beyond_11_outdoor.webp", alt: "Sunny afternoon in patterned shirt", aspect: "portrait" },
  { src: "/images/beyond/beyond_08_art.webp", alt: "Minimalist terracotta sculpture in sunlight", aspect: "portrait" },
  { src: "/images/beyond/beyond_15_studio.webp", alt: "Formal shirt and tie studio portrait", aspect: "portrait" },
  { src: "/images/beyond/beyond_07_lounge.webp", alt: "Travel lounge before a flight", aspect: "portrait" },
  { src: "/images/beyond/beyond_06_cafe.webp", alt: "Relaxed coffee break", aspect: "portrait" },
  { src: "/images/beyond/beyond_09_orange_wall.webp", alt: "Patterned shirt against orange wall", aspect: "portrait" },
  { src: "/images/beyond/beyond_16_selfie.webp", alt: "Casual everyday selfie", aspect: "portrait" },
  { src: "/images/beyond/beyond_10_senator.webp", alt: "Classic black Senator attire", aspect: "portrait" },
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
              loading="lazy"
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
