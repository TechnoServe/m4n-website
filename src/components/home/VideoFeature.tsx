"use client";

import Image from "next/image";
import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { Kicker } from "@/components/ui/Typography";

const VIDEO_ID = "dYuDFpEPTVs";
const VIDEO_TITLE = "Millers for Nutrition: the coalition in three minutes";

// Coalition film. Shows a poster until played, then loads the YouTube player
// (privacy-enhanced domain, nothing loads from YouTube before the click).
export function VideoFeature() {
  const [playing, setPlaying] = useState(false);

  return (
    <section className="pt-24" data-reveal="">
      <Container className="grid items-end gap-x-12 gap-y-8 md:grid-cols-[2fr_1fr]">
        <div className="relative aspect-video overflow-hidden border border-line bg-brown">
          {playing ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?rel=0&autoplay=1`}
              title={VIDEO_TITLE}
              allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="absolute inset-0 h-full w-full border-0"
            />
          ) : (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              aria-label="Play: Millers on why they fortify"
              className="group absolute inset-0 block h-full w-full"
            >
              <Image
                src="/images/video-poster.png"
                alt=""
                fill
                sizes="(min-width: 768px) 66vw, 100vw"
                className="object-cover transition-[filter] group-hover:brightness-110"
              />
              <span className="absolute top-1/2 left-1/2 flex size-24 -translate-1/2 items-center justify-center rounded-full bg-orange shadow-[0_8px_32px_rgba(0,0,0,.35)]">
                <span className="ml-1.5 h-0 w-0 border-y-[16px] border-l-[28px] border-y-transparent border-l-white" />
              </span>
            </button>
          )}
        </div>

        <div>
          <Kicker>Watch · 3 min</Kicker>
          <h2 className="mb-3.5 text-[clamp(26px,3vw,38px)] leading-[1.05] font-bold tracking-[-1px] text-pretty text-black">
            Millers on why they fortify
          </h2>
          <p className="leading-[1.55]">
            Mill owners, country teams and partners on what membership changed for their business
            and for the people who eat their flour, oil and rice.
          </p>
        </div>
      </Container>
    </section>
  );
}
