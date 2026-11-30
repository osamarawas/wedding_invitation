"use client";

import { Reveal } from "@/components/Reveal";
import { useSite } from "@/components/SiteProvider";
import { formatEventTime, wedding } from "@/config/wedding";
import { dictionary } from "@/i18n/dictionary";

export function Timeline() {
  const { locale } = useSite();
  const copy = dictionary[locale];

  return (
    <section className="section timeline-section">
      <img className="timeline-flower" src="/media/blossoms.png" alt="" />
      <img className="timeline-petals" src="/media/petals.png" alt="" />
      <Reveal>
        <h2 className="section-title display">{copy.programTitle}</h2>
        <ol className="timeline">
          {wedding.schedule.map((item) => (
            <li key={`${item.hour}-${item.minute}`}>
              <span className="event">{item[locale]}</span>
              <span className="dot" aria-hidden="true" />
              <time className="time-num">{formatEventTime(locale, item.hour, item.minute)}</time>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}
