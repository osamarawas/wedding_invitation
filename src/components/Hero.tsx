"use client";

import { Divider } from "@/components/Divider";
import { Reveal } from "@/components/Reveal";
import { useSite } from "@/components/SiteProvider";
import { formatWeddingDate, wedding } from "@/config/wedding";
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
        <p className="kicker">{copy.invitedKicker}</p>
        <p className="invite-line">{copy.invited}</p>
        <h1 className="names display">
          <span>{wedding.groom[locale]}</span>

          <span className="amp">{locale === "ar" ? "و" : "&"}</span>
          <span>{wedding.bride[locale]}</span>
        </h1>
        <Divider />
        <p className="hero-date">{formatWeddingDate(locale, false)}</p>
      </Reveal>
    </header>
  );
}
