"use client";

import { Divider } from "@/components/Divider";
import { Reveal } from "@/components/Reveal";
import { useSite } from "@/components/SiteProvider";
import {
  formatEveningClock,
  formatGregorianDate,
  formatHijriDate,
  formatWeekday,
  wedding,
} from "@/config/wedding";
import { dictionary } from "@/i18n/dictionary";

export function Hero() {
  const { locale } = useSite();
  const copy = dictionary[locale];

  return (
    <header className="hero">
      <img className="hero-fog" src="/media/fog.png" alt="" />
      <img className="hero-branch" src="/media/blossoms-cascade.png" alt="" />
      <img className="hero-feathers" src="/media/petals.png" alt="" />
      <img className="hero-sparkle" src="/media/sparkle.png" alt="" />
      <Reveal>
        <p className="kliisha-preface display">
          <span>{copy.nightJoy}</span>
          <span>{copy.honoured}</span>
        </p>
        <p className="kliisha-families display">
          <span>{wedding.groom.family[locale]}</span>
          <span className="kliisha-waw">{locale === "ar" ? "و" : "&"}</span>
          <span>{wedding.bride.family[locale]}</span>
        </p>
        <p className="kliisha-invite">{copy.honourInvite}</p>
        <p className="kliisha-children">{copy.theirChildren}</p>
        <h1 className="kliisha-pair">
          <span className="kliisha-person">
            <span className="kliisha-title display">{wedding.groom.title[locale]}</span>
            <span className="kliisha-name display">{wedding.groom.given[locale]}</span>
          </span>
          <span className="kliisha-amp">&</span>
          <span className="kliisha-person">
            <span className="kliisha-title display">{wedding.bride.title[locale]}</span>
            <span className="kliisha-name display">{wedding.bride.given[locale]}</span>
          </span>
        </h1>
        <Divider />
        <div className="kliisha-when">
          <p>{copy.godWilling}</p>
          <p className="kliisha-day display">
            {copy.dayWord ? `${copy.dayWord} ${formatWeekday(locale)}` : formatWeekday(locale)}
          </p>
          <p className="kliisha-match">
            <span className="display">{formatHijriDate(locale)}</span>
            {` ${copy.corresponding} `}
            <span>
              {formatGregorianDate(locale)}
              {copy.gregorianMark ? ` ${copy.gregorianMark}` : ""}
            </span>
          </p>
          <p className="kliisha-hour display">
            {copy.hourWord ? `${copy.hourWord} ` : ""}
            {formatEveningClock()} {copy.eveningWord}
          </p>
        </div>
        <p className="kliisha-venue display">{wedding.venue[locale]}</p>
      </Reveal>
    </header>
  );
}
