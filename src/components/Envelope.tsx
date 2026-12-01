"use client";

import { useEffect, useRef, useState } from "react";
import { dictionary } from "@/i18n/dictionary";
import { useSite } from "@/components/SiteProvider";

export function Envelope({ onDone }: { onDone: () => void }) {
  const { locale, reduced, playMusic } = useSite();
  const copy = dictionary[locale];
  const [open, setOpen] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timers.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const openEnvelope = () => {
    if (open) return;
    playMusic();
    if (reduced) {
      onDone();
      return;
    }
    setOpen(true);
    timers.current.push(window.setTimeout(() => setLeaving(true), 2100));
    timers.current.push(window.setTimeout(onDone, 2720));
  };

  return (
    <div className={`intro ${open ? "is-open" : ""} ${leaving ? "is-leaving" : ""}`}>
      <div className="env-scene">
        <button
          type="button"
          className={`env ${open ? "is-open" : ""}`}
          aria-label={copy.openHint}
          onClick={openEnvelope}
        >
          <span className="env-body" />
          <span className="env-letter">
            <span className="letter-kicker">{copy.envelopeKicker}</span>
            <span className="letter-title">{copy.envelopeTitle}</span>
          </span>
          <span className="env-pocket" />
          <span className="env-flap" />
          <img className="env-seal" src="/media/seal.png" alt="" />
          <span className="env-tap">{copy.tapHere}</span>
        </button>
      </div>
    </div>
  );
}
