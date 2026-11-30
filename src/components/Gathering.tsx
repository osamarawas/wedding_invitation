"use client";

import { Reveal } from "@/components/Reveal";
import { useSite } from "@/components/SiteProvider";
import { formatWeddingDate, formatWeddingTime, mapsUrl, wedding } from "@/config/wedding";
import { dictionary } from "@/i18n/dictionary";

export function Gathering() {
  const { locale } = useSite();
  const copy = dictionary[locale];
  const venue = wedding.venue[locale];

  return (
    <section className="section" id="details">
      <img className="gather-sakura" src="/media/sakura-stem.png" alt="" />
      <img className="gather-feathers" src="/media/feathers.png" alt="" />
      <Reveal>
        <h2 className="section-title display">{copy.detailsTitle}</h2>
        <div className="facts">
          <div>
            <p className="fact-label">{copy.dateLabel}</p>
            <p className="fact-value display">{formatWeddingDate(locale, true)}</p>
          </div>
          <div>
            <p className="fact-label">{copy.timeLabel}</p>
            <p className="fact-value display">{formatWeddingTime(locale)}</p>
          </div>
          <div>
            <p className="fact-label">{copy.venueLabel}</p>
            <p className="fact-value display">{venue}</p>
            {wedding.address[locale] ? <p className="muted">{wedding.address[locale]}</p> : null}
          </div>
        </div>
        <div className="map-card">
          <div className="map-art" aria-hidden="true">
            <span className="map-road road-a" />
            <span className="map-road road-b" />
            <span className="pin" />
          </div>
          <div className="map-copy">
            <p className="fact-label">{copy.locationTitle}</p>
            <p className="fact-value display">{venue}</p>
            <a className="btn" href={mapsUrl(venue)} target="_blank" rel="noopener noreferrer">
              {copy.openMap}
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
