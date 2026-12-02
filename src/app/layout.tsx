import { headers } from "next/headers";
import { Amiri, Aref_Ruqaa, Cormorant_Garamond, Great_Vibes, Tajawal } from "next/font/google";
import "./globals.css";

const amiri = Amiri({
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-amiri",
  display: "swap",
});

const aref = Aref_Ruqaa({
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  variable: "--font-aref",
  display: "swap",
});

const tajawal = Tajawal({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "700"],
  variable: "--font-tajawal",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const script = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-script",
  display: "swap",
});

const shareTitle = "زفاف فراس وشهد";
const shareDescription =
  "دعوة لحضور حفل زفاف فراس تركماني وشهد رواس، السبت ٢٦ كانون الأول ٢٠٢٦، الساعة ٧:٠٠ مساءً في زملكا - شارع الصالات - صالة القصر الملكي";

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const headerList = await headers();
  const host = (headerList.get("x-forwarded-host") ?? headerList.get("host") ?? "localhost:3001")
    .split(",")[0]
    .trim();
  const forwardedProto = headerList.get("x-forwarded-proto")?.split(",")[0].trim();
  const proto = forwardedProto || (host.startsWith("localhost") || host.startsWith("127.") ? "http" : "https");
  const origin = `${proto}://${host}`;
  const image = `${origin}/share.jpg`;

  return (
    <html lang="ar" dir="rtl" data-theme="ivory" suppressHydrationWarning>
      <head>
        <title>{shareTitle}</title>
        <meta name="description" content={shareDescription} />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="ar_AR" />
        <meta property="og:site_name" content={shareTitle} />
        <meta property="og:title" content={shareTitle} />
        <meta property="og:description" content={shareDescription} />
        <meta property="og:url" content={origin} />
        <meta property="og:image" content={image} />
        <meta property="og:image:type" content="image/jpeg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content={shareTitle} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={shareTitle} />
        <meta name="twitter:description" content={shareDescription} />
        <meta name="twitter:image" content={image} />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var t=localStorage.getItem('wedding-theme');if(t==='ivory'||t==='wine'||t==='blush'||t==='pearl')document.documentElement.dataset.theme=t;}catch(e){}",
          }}
        />
      </head>
      <body className={`${amiri.variable} ${aref.variable} ${tajawal.variable} ${cormorant.variable} ${script.variable}`}>
        {children}
      </body>
    </html>
  );
}
