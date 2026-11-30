"use client";

import { useEffect } from "react";
import { CalendarPanel } from "@/components/CalendarPanel";
import { Controls } from "@/components/Controls";
import { Countdown } from "@/components/Countdown";
import { Decor } from "@/components/Decor";
import { Envelope } from "@/components/Envelope";
import { Gallery } from "@/components/Gallery";
import { Gathering } from "@/components/Gathering";
import { Hero } from "@/components/Hero";
import { Rsvp } from "@/components/Rsvp";
import { SiteProvider, useSite } from "@/components/SiteProvider";
import { Timeline } from "@/components/Timeline";
import { Verse } from "@/components/Verse";

function InvitationView() {
  const { opened, auto, setAuto, reduced, completeIntro } = useSite();

  useEffect(() => {
    if (!opened || !auto || reduced) return;
    let frame = 0;
    let alive = true;
    const stop = () => {
      alive = false;
      window.cancelAnimationFrame(frame);
      setAuto(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "].includes(event.key)) {
        stop();
      }
    };
    const tick = () => {
      if (!alive) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (window.scrollY >= max - 2) {
        alive = false;
        setAuto(false);
        return;
      }
      window.scrollBy(0, 0.85);
      frame = window.requestAnimationFrame(tick);
    };
    const start = window.setTimeout(() => {
      frame = window.requestAnimationFrame(tick);
    }, 1400);
    window.addEventListener("wheel", stop, { passive: true });
    window.addEventListener("touchmove", stop, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      alive = false;
      window.clearTimeout(start);
      window.cancelAnimationFrame(frame);
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchmove", stop);
      window.removeEventListener("keydown", onKey);
    };
  }, [opened, auto, reduced, setAuto]);

  return (
    <div className="page">
      <Decor />
      <Controls />
      <main id="invitation" inert={opened ? undefined : true}>
        <Hero />
        <Verse />
        <Countdown />
        <CalendarPanel />
        <Timeline />
        <Gathering />
        <Gallery />
        <Rsvp />
      </main>
      {opened ? null : <Envelope onDone={completeIntro} />}
    </div>
  );
}

export function Invitation() {
  return (
    <SiteProvider>
      <InvitationView />
    </SiteProvider>
  );
}
