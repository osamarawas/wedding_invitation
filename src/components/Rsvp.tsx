"use client";

import { Divider } from "@/components/Divider";
import { Reveal } from "@/components/Reveal";
import { useSite } from "@/components/SiteProvider";
import { wedding, whatsappUrl } from "@/config/wedding";
import { dictionary } from "@/i18n/dictionary";

function WhatsAppIcon() {
  return (
    <svg className="wa-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12.04 2C6.58 2 2.15 6.4 2.15 11.83c0 1.74.46 3.44 1.34 4.94L2 22l5.39-1.41a10.1 10.1 0 0 0 4.65 1.18h.01c5.46 0 9.89-4.4 9.89-9.83C21.94 6.4 17.5 2 12.04 2zm5.76 14.15c-.24.68-1.4 1.25-1.93 1.33-.49.07-1.1.1-1.78-.11-.41-.13-.94-.31-1.62-.6-2.85-1.23-4.7-4.1-4.84-4.29-.14-.19-1.15-1.53-1.15-2.92 0-1.39.73-2.07 1-2.36.24-.26.64-.38.85-.38.21 0 .42 0 .6.01.19.01.45-.07.7.54.26.62.87 2.14.95 2.3.08.16.13.34.03.55-.1.21-.16.34-.31.52-.16.18-.33.4-.47.54-.16.15-.32.32-.14.62.19.31.83 1.37 1.78 2.22 1.22 1.09 2.25 1.43 2.57 1.59.32.16.5.13.69-.08.19-.21.8-.93 1.01-1.25.21-.32.43-.26.72-.16.29.1 1.84.87 2.16 1.03.32.16.53.24.61.37.08.13.08.76-.16 1.44z"
      />
    </svg>
  );
}

export function Rsvp() {
  const { locale } = useSite();
  const copy = dictionary[locale];

  return (
    <section className="section rsvp" id="rsvp">
      <img className="rsvp-peony" src="/media/peony.png" alt="" />
      <img className="rsvp-butterfly" src="/media/crystal-butterfly.png" alt="" />
      <Reveal>
        <Divider />
        <h2 className="section-title display">{copy.rsvpTitle}</h2>
        <p className="rsvp-body">{copy.rsvpBody}</p>
        <div className="rsvp-actions">
          <a className="btn" href={whatsappUrl(wedding.groom.whatsapp)} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon />
            {copy.rsvpGroom}
          </a>
          <a className="btn" href={whatsappUrl(wedding.bride.whatsapp)} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon />
            {copy.rsvpBride}
          </a>
        </div>
        <p className="rsvp-apology">{copy.rsvpApology}</p>
        <p className="footer-note display">{copy.footer}</p>
      </Reveal>
    </section>
  );
}
