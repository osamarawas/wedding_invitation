"use client";

import { Frame } from "@/components/Frame";
import { Reveal } from "@/components/Reveal";
import { useSite } from "@/components/SiteProvider";
import { formatEventTime, formatMonthTitle, googleCalendarUrl, wedding } from "@/config/wedding";
import { dictionary } from "@/i18n/dictionary";

const weekdayAr = ["سبت", "أحد", "إثن", "ثلا", "أرب", "خمي", "جمع"];
const weekdayEn = ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"];

function Heart() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 20.2s-6.4-4-6.4-8.4C5.6 9 7.4 7.2 9.5 7.2c1.2 0 2.2.6 2.5 1.6.3-1 1.3-1.6 2.5-1.6 2.1 0 3.9 1.8 3.9 4.6 0 4.4-6.4 8.4-6.4 8.4z" />
    </svg>
  );
}

export function CalendarPanel() {
  const { locale } = useSite();
  const copy = dictionary[locale];
  const event = new Date(wedding.startsAt);
  const year = event.getFullYear();
  const month = event.getMonth();
  const weddingDay = event.getDate();
  const firstWeekday = new Date(year, month, 1).getDay();
  const offset = (firstWeekday + 1) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = Array.from({ length: offset + daysInMonth }, (_, index) =>
    index < offset ? null : index - offset + 1,
  );
  const title =
    locale === "ar"
      ? `حفل زفاف ${wedding.bride.ar} و${wedding.groom.ar}`
      : `Wedding of ${wedding.bride.en} and ${wedding.groom.en}`;
  const details = wedding.schedule
    .map((item) => `${formatEventTime(locale, item.hour, item.minute)} ${item[locale]}`)
    .join("\n");
  const location = wedding.address[locale]
    ? `${wedding.venue[locale]} — ${wedding.address[locale]}`
    : wedding.venue[locale];
  const href = googleCalendarUrl(title, details, location);

  return (
    <section className="section">
      <img className="calendar-jewel floral-blush" src="/media/jeweled-flower.png" alt="" />
      <Reveal>
        <Frame className="calendar-frame">
          <h2 className="calendar-title display">{formatMonthTitle(locale)}</h2>
          <div className="cal-grid" role="grid" aria-label={copy.calendarLabel}>
            {(locale === "ar" ? weekdayAr : weekdayEn).map((label) => (
              <span className="cal-dow" key={label}>
                {label}
              </span>
            ))}
            {cells.map((day, index) =>
              day === null ? (
                <span key={`empty-${index}`} />
              ) : (
                <span key={day} className={`day ${day === weddingDay ? "is-wedding" : ""}`}>
                  {day === weddingDay ? <Heart /> : null}
                  <span>{day}</span>
                </span>
              ),
            )}
          </div>
        </Frame>
        <div className="calendar-actions">
          <a className="quiet-link" href={href} target="_blank" rel="noopener noreferrer">
            {copy.addCalendar}
          </a>
        </div>
      </Reveal>
    </section>
  );
}
