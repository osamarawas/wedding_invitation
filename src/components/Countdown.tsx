"use client";

import { useEffect, useState } from "react";
import { Reveal } from "@/components/Reveal";
import { useSite } from "@/components/SiteProvider";
import { wedding } from "@/config/wedding";
import { dictionary, unitLabel } from "@/i18n/dictionary";

const target = new Date(wedding.startsAt).getTime();

function parts(now: number) {
  const distance = target - now;
  const total = Math.max(0, Math.floor(distance / 1000));
  return {
    day: Math.floor(total / 86400),
    hour: Math.floor((total % 86400) / 3600),
    minute: Math.floor((total % 3600) / 60),
    second: total % 60,
    done: distance <= 0,
  };
}

export function Countdown() {
  const { locale } = useSite();
  const copy = dictionary[locale];
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const remaining = now === null ? null : parts(now);
  const units = (["day", "hour", "minute", "second"] as const).map((unit) => ({
    unit,
    value: remaining ? remaining[unit] : null,
  }));

  return (
    <section className="section">
      <img className="count-bloom" src="/media/cherry-blossoms.png" alt="" />
      <img className="count-butterflies" src="/media/butterflies.png" alt="" />
      <Reveal>
        <h2 className="section-title display">{copy.countdownTitle}</h2>
        <div className="count-grid" role="timer" aria-live="polite">
          {units.map((item) => (
            <div className="count-cell" key={item.unit}>
              <span className="num" key={item.value ?? "wait"}>
                {item.value === null
                  ? "--"
                  : item.unit === "day"
                    ? item.value
                    : String(item.value).padStart(2, "0")}
              </span>
              <span className="count-label">{unitLabel(locale, item.value ?? 0, item.unit)}</span>
            </div>
          ))}
        </div>
        {remaining?.done ? (
          <div className="arrived">
            <p className="display arrived-title">{copy.arrived}</p>
            <p className="muted">{copy.arrivedNote}</p>
          </div>
        ) : null}
      </Reveal>
    </section>
  );
}
