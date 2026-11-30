"use client";

import { Frame } from "@/components/Frame";
import { Reveal } from "@/components/Reveal";
import { quran } from "@/config/wedding";
import { useSite } from "@/components/SiteProvider";

export function Verse() {
  const { locale } = useSite();

  return (
    <section className="section verse-section">
      <img className="verse-garland" src="/media/floral-garland.png" alt="" />
      <img className="verse-bunch" src="/media/blossom-bunch.png" alt="" />
      <img className="verse-side" src="/media/rose-butterfly.png" alt="" />
      <Reveal>
        <Frame>
          <p className="bismillah" dir="rtl" lang="ar">
            {quran.bismillah}
          </p>
          <blockquote className="verse-text" dir="rtl" lang="ar">
            {quran.verse}
          </blockquote>
          <p className="verse-source">{quran.source[locale]}</p>
        </Frame>
      </Reveal>
    </section>
  );
}
