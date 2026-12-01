import type { Locale } from "@/i18n/dictionary";

/**
 * Syrian Shami evening, beginning at 8:00 PM.
 * Gallery images are trial decorations, not the couple's photographs.
 */
export const wedding = {
  startsAt: "2026-12-26T20:00:00+03:00",
  endsAt: "2026-12-27T00:30:00+03:00",
  timeZone: "Asia/Riyadh",
  bride: {
    ar: "شهد رواس",
    en: "Shahd Rawas",
    given: { ar: "شهد", en: "Shahd" },
    title: { ar: "الانسة", en: "Miss" },
    family: { ar: "آل رواس", en: "Rawas" },
    whatsapp: "963934203718",
  },
  groom: {
    ar: "فراس تركماني",
    en: "Firas Turkmani",
    given: { ar: "فراس", en: "Firas" },
    title: { ar: "الشاب", en: "Mr." },
    family: { ar: "آل تركماني", en: "Turkmani" },
    whatsapp: "963956751267",
  },
  venue: {
    ar: "صالة أفراح القصر الملكي",
    en: "Al-Qasr Al-Malaki Wedding Hall",
  },
  address: {
    ar: "",
    en: "",
  },
  mapsUrl: "https://maps.app.goo.gl/5UU9xAhXFVp8wKEB9",
  photos: [
    { src: "/media/blossoms.png", alt: { ar: "صورة تجريبية، أزهار وردية", en: "Trial image, pink blossoms" } },
    { src: "/media/bow.png", alt: { ar: "صورة تجريبية، فيونكة", en: "Trial image, silk bow" } },
    { src: "/media/envelope.jpg", alt: { ar: "صورة تجريبية، ظرف الدعوة", en: "Trial image, invitation envelope" } },
    { src: "/media/pearl-flowers.png", alt: { ar: "صورة تجريبية، أزهار لؤلؤية", en: "Trial image, pearl flowers" } },
  ],
  schedule: [
    { hour: 20, minute: 0, ar: "استقبال المدعوين", en: "Welcoming the guests" },
    { hour: 21, minute: 0, ar: "زفّة العريس", en: "The groom's zaffe" },
    { hour: 21, minute: 30, ar: "زفّة العروس", en: "The bride's zaffe" },
    { hour: 22, minute: 15, ar: "جلوس العروسين", en: "Seating the couple" },
    { hour: 22, minute: 45, ar: "العشاء", en: "Dinner" },
    { hour: 23, minute: 30, ar: "قص الكعكة", en: "Cutting the cake" },
    { hour: 0, minute: 0, ar: "الدبكة والسهر", en: "Dabke and the evening" },
  ],
};

export const quran = {
  bismillah: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
  verse:
    "﴿ وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً ﴾",
  source: {
    ar: "سورة الروم — ٢١",
    en: "Surah Ar-Rum — 21",
  },
};

const localeTag = (locale: Locale) => (locale === "ar" ? "ar-EG-u-nu-latn" : "en-GB");

export function formatWeddingDate(locale: Locale, withWeekday: boolean) {
  return new Intl.DateTimeFormat(localeTag(locale), {
    weekday: withWeekday ? "long" : undefined,
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: wedding.timeZone,
  }).format(new Date(wedding.startsAt));
}

export function formatWeddingTime(locale: Locale) {
  return new Intl.DateTimeFormat(localeTag(locale), {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: wedding.timeZone,
  }).format(new Date(wedding.startsAt));
}

export function formatMonthTitle(locale: Locale) {
  return new Intl.DateTimeFormat(localeTag(locale), {
    month: "long",
    year: "numeric",
    timeZone: wedding.timeZone,
  }).format(new Date(wedding.startsAt));
}

function toGoogleUtc(iso: string) {
  const date = new Date(iso);
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${date.getUTCFullYear()}${pad(date.getUTCMonth() + 1)}${pad(date.getUTCDate())}T${pad(date.getUTCHours())}${pad(date.getUTCMinutes())}${pad(date.getUTCSeconds())}Z`;
}

export function googleCalendarUrl(title: string, details: string, location: string) {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
    dates: `${toGoogleUtc(wedding.startsAt)}/${toGoogleUtc(wedding.endsAt)}`,
    details,
    location,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function eventDate(hour: number, minute: number) {
  const day = hour < 8 ? "27" : "26";
  const pad = (value: number) => String(value).padStart(2, "0");
  return new Date(`2026-12-${day}T${pad(hour)}:${pad(minute)}:00+03:00`);
}

export function formatEventTime(locale: Locale, hour: number, minute: number) {
  return new Intl.DateTimeFormat(localeTag(locale), {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: wedding.timeZone,
  }).format(eventDate(hour, minute));
}

export function whatsappUrl(number: string) {
  return `https://wa.me/${number.replace(/[^\d]/g, "")}`;
}

export function mapsUrl(venue: string) {
  if (wedding.mapsUrl) return wedding.mapsUrl;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(venue)}`;
}
