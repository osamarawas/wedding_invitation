export type Locale = "ar" | "en";

export type Copy = {
  invitedKicker: string;
  invited: string;
  bride: string;
  groom: string;
  openHint: string;
  skip: string;
  envelopeKicker: string;
  envelopeTitle: string;
  countdownTitle: string;
  dayOne: string;
  dayTwo: string;
  dayFew: string;
  dayMany: string;
  hourOne: string;
  hourTwo: string;
  hourFew: string;
  hourMany: string;
  minuteOne: string;
  minuteTwo: string;
  minuteFew: string;
  minuteMany: string;
  secondOne: string;
  secondTwo: string;
  secondFew: string;
  secondMany: string;
  arrived: string;
  arrivedNote: string;
  addCalendar: string;
  confirm: string;
  programTitle: string;
  detailsTitle: string;
  dateLabel: string;
  timeLabel: string;
  venueLabel: string;
  locationTitle: string;
  openMap: string;
  galleryTitle: string;
  galleryNote: string;
  galleryEmpty: string;
  galleryClose: string;
  galleryPrev: string;
  galleryNext: string;
  rsvpTitle: string;
  rsvpBody: string;
  rsvpButton: string;
  rsvpBride: string;
  rsvpGroom: string;
  rsvpMessage: string;
  whatsappPending: string;
  musicPlay: string;
  musicPause: string;
  musicUnavailable: string;
  themeLabel: string;
  themeIvory: string;
  themeWine: string;
  langSwitch: string;
  langCode: string;
  autoPause: string;
  autoPlay: string;
  autoPauseLabel: string;
  autoPlayLabel: string;
  footer: string;
  calendarLabel: string;
  pageTitle: string;
};

export const dictionary: Record<Locale, Copy> = {
  ar: {
    invitedKicker: "دعوة زفاف",
    invited: "يسرّنا دعوتكم لمشاركتنا فرحة هذا اليوم",
    bride: "شهد رواس",
    groom: "فراس تركماني",
    openHint: "المس الظرف لفتح الدعوة",
    skip: "تخطّي المقدمة",
    envelopeKicker: "بكل الود",
    envelopeTitle: "دعوة زفاف",
    countdownTitle: "العدّ التنازلي",
    dayOne: "يوم",
    dayTwo: "يومان",
    dayFew: "أيام",
    dayMany: "يومًا",
    hourOne: "ساعة",
    hourTwo: "ساعتان",
    hourFew: "ساعات",
    hourMany: "ساعة",
    minuteOne: "دقيقة",
    minuteTwo: "دقيقتان",
    minuteFew: "دقائق",
    minuteMany: "دقيقة",
    secondOne: "ثانية",
    secondTwo: "ثانيتان",
    secondFew: "ثوانٍ",
    secondMany: "ثانية",
    arrived: "حان الموعد",
    arrivedNote: "اليوم الذي نحتفل به قد أتى",
    addCalendar: "أضف إلى التقويم",
    confirm: "تأكيد الحضور",
    programTitle: "برنامج اليوم",
    detailsTitle: "تفاصيل الحفل",
    dateLabel: "التاريخ",
    timeLabel: "الوقت",
    venueLabel: "المكان",
    locationTitle: "الموقع",
    openMap: "افتح الموقع في خرائط جوجل",
    galleryTitle: "معرض الصور",
    galleryNote: "صور تجريبية إلى أن تصل صور الزفاف",
    galleryEmpty: "ستُضاف صور الزفاف هنا",
    galleryClose: "إغلاق",
    galleryPrev: "السابقة",
    galleryNext: "التالية",
    rsvpTitle: "تأكيد الحضور",
    rsvpBody: "يسعدنا حضوركم ومشاركتكم فرحتنا. أرسلوا تأكيدكم عبر واتساب.",
    rsvpButton: "التأكيد عبر واتساب",
    rsvpBride: "تأكيد للعروس",
    rsvpGroom: "تأكيد للعريس",
    rsvpMessage: "السلام عليكم، أود تأكيد حضوري في حفل زفاف شهد رواس وفراس تركماني يوم 26 ديسمبر 2026.",
    whatsappPending: "سيُربط الزر برقمكم مباشرة عند إضافته",
    musicPlay: "تشغيل الموسيقى",
    musicPause: "إيقاف الموسيقى",
    musicUnavailable: "الموسيقى غير متاحة",
    themeLabel: "المظهر",
    themeIvory: "المظهر الزهري",
    themeWine: "المظهر العنّابي",
    langSwitch: "Switch to English",
    langCode: "EN",
    autoPause: "إيقاف",
    autoPlay: "تمرير",
    autoPauseLabel: "إيقاف الحركة التلقائية",
    autoPlayLabel: "تشغيل الحركة التلقائية",
    footer: "بانتظار لقياكم",
    calendarLabel: "تقويم شهر الزفاف",
    pageTitle: "زفاف شهد وفراس",
  },
  en: {
    invitedKicker: "A wedding celebration",
    invited: "We would be honoured by your presence",
    bride: "Shahd Rawas",
    groom: "Firas Turkmani",
    openHint: "Touch the envelope to open your invitation",
    skip: "Skip the introduction",
    envelopeKicker: "With love",
    envelopeTitle: "Wedding Invitation",
    countdownTitle: "Counting the days",
    dayOne: "Day",
    dayTwo: "Days",
    dayFew: "Days",
    dayMany: "Days",
    hourOne: "Hour",
    hourTwo: "Hours",
    hourFew: "Hours",
    hourMany: "Hours",
    minuteOne: "Minute",
    minuteTwo: "Minutes",
    minuteFew: "Minutes",
    minuteMany: "Minutes",
    secondOne: "Second",
    secondTwo: "Seconds",
    secondFew: "Seconds",
    secondMany: "Seconds",
    arrived: "This is the day",
    arrivedNote: "The celebration has begun",
    addCalendar: "Add to calendar",
    confirm: "Confirm attendance",
    programTitle: "Order of the day",
    detailsTitle: "The celebration",
    dateLabel: "Date",
    timeLabel: "Time",
    venueLabel: "Place",
    locationTitle: "Location",
    openMap: "Open in Google Maps",
    galleryTitle: "Gallery",
    galleryNote: "Trial images until the wedding photographs arrive",
    galleryEmpty: "Wedding photographs will be placed here",
    galleryClose: "Close",
    galleryPrev: "Previous",
    galleryNext: "Next",
    rsvpTitle: "Kindly reply",
    rsvpBody: "We would be delighted to welcome you. Confirm your attendance on WhatsApp.",
    rsvpButton: "Confirm on WhatsApp",
    rsvpBride: "Confirm with the bride",
    rsvpGroom: "Confirm with the groom",
    rsvpMessage: "Hello, I would like to confirm my attendance at the wedding of Shahd Rawas and Firas Turkmani on 26 December 2026.",
    whatsappPending: "This button will open your number directly once it is added",
    musicPlay: "Play music",
    musicPause: "Pause music",
    musicUnavailable: "Music is unavailable",
    themeLabel: "Theme",
    themeIvory: "Rose theme",
    themeWine: "Wine theme",
    langSwitch: "التبديل إلى العربية",
    langCode: "ع",
    autoPause: "Pause",
    autoPlay: "Scroll",
    autoPauseLabel: "Pause automatic scrolling",
    autoPlayLabel: "Play automatic scrolling",
    footer: "Until the day we meet",
    calendarLabel: "Wedding month",
    pageTitle: "Shahd & Firas",
  },
};

export function unitLabel(locale: Locale, value: number, unit: "day" | "hour" | "minute" | "second") {
  const copy = dictionary[locale];
  const forms = {
    day: [copy.dayOne, copy.dayTwo, copy.dayFew, copy.dayMany],
    hour: [copy.hourOne, copy.hourTwo, copy.hourFew, copy.hourMany],
    minute: [copy.minuteOne, copy.minuteTwo, copy.minuteFew, copy.minuteMany],
    second: [copy.secondOne, copy.secondTwo, copy.secondFew, copy.secondMany],
  }[unit];
  if (locale === "en") return value === 1 ? forms[0] : forms[3];
  if (value === 1) return forms[0];
  if (value === 2) return forms[1];
  if (value >= 3 && value <= 10) return forms[2];
  return forms[3];
}
