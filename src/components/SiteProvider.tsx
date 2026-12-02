"use client";

import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { languageSwitchEnabled } from "@/config/wedding";
import { dictionary, type Locale } from "@/i18n/dictionary";

const themes = ["ivory", "wine", "blush", "pearl"] as const;

export type Theme = (typeof themes)[number];

function isTheme(value: string | null): value is Theme {
  return themes.some((theme) => theme === value);
}

type SiteContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  playing: boolean;
  audioError: boolean;
  toggleMusic: () => void;
  playMusic: () => void;
  auto: boolean;
  setAuto: (value: boolean) => void;
  opened: boolean;
  completeIntro: () => void;
  reduced: boolean;
};

const SiteContext = createContext<SiteContextValue | null>(null);

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function SiteProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>("ar");
  const [theme, setTheme] = useState<Theme>("ivory");
  const [playing, setPlaying] = useState(false);
  const [audioError, setAudioError] = useState(false);
  const [auto, setAuto] = useState(false);
  const [opened, setOpened] = useState(false);
  const [reduced, setReduced] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const setThemeValue = (next: Theme) => {
    setTheme(next);
    document.documentElement.dataset.theme = next;
    localStorage.setItem("wedding-theme", next);
  };

  const setLocaleValue = (next: Locale) => {
    setLocale(next);
    document.documentElement.lang = next;
    document.documentElement.dir = next === "ar" ? "rtl" : "ltr";
    document.title = dictionary[next].pageTitle;
    localStorage.setItem("wedding-locale", next);
  };

  useLayoutEffect(() => {
    const storedTheme = localStorage.getItem("wedding-theme");
    const storedLocale = localStorage.getItem("wedding-locale");
    const nextTheme: Theme = isTheme(storedTheme) ? storedTheme : "ivory";
    const nextLocale: Locale =
      languageSwitchEnabled && (storedLocale === "en" || storedLocale === "ar") ? storedLocale : "ar";
    setTheme(nextTheme);
    setLocale(nextLocale);
    document.documentElement.dataset.theme = nextTheme;
    document.documentElement.lang = nextLocale;
    document.documentElement.dir = nextLocale === "ar" ? "rtl" : "ltr";
    document.title = dictionary[nextLocale].pageTitle;
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduced(media.matches);
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    const audio = new Audio("/media/song.mp3");
    audio.loop = true;
    audio.preload = "auto";
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    const onError = () => setAudioError(true);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);
    audio.addEventListener("error", onError);
    audioRef.current = audio;
    return () => {
      audio.pause();
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      audio.removeEventListener("error", onError);
      audioRef.current = null;
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = opened ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [opened]);

  const value = useMemo<SiteContextValue>(
    () => ({
      locale,
      setLocale: setLocaleValue,
      theme,
      setTheme: setThemeValue,
      playing,
      audioError,
      toggleMusic: () => {
        const audio = audioRef.current;
        if (!audio || audioError) return;
        if (audio.paused) {
          void audio.play().catch(() => setAudioError(true));
          return;
        }
        audio.pause();
      },
      playMusic: () => {
        const audio = audioRef.current;
        if (!audio || audioError || !audio.paused) return;
        void audio.play().catch(() => setAudioError(true));
      },
      auto,
      setAuto,
      opened,
      completeIntro: () => {
        setOpened(true);
        if (!prefersReducedMotion()) setAuto(true);
      },
      reduced,
    }),
    [locale, theme, playing, audioError, auto, opened, reduced],
  );

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export function useSite() {
  const context = useContext(SiteContext);
  if (!context) throw new Error("useSite must be used within SiteProvider");
  return context;
}
