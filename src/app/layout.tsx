import type { Metadata } from "next";
import { Amiri, Cormorant_Garamond, Great_Vibes, Tajawal } from "next/font/google";
import "./globals.css";

const amiri = Amiri({
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-amiri",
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

export const metadata: Metadata = {
  title: "زفاف شهد وفراس",
  description: "دعوة لحضور حفل زفاف شهد رواس وفراس تركماني",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl" data-theme="ivory" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var t=localStorage.getItem('wedding-theme');if(t==='ivory'||t==='wine')document.documentElement.dataset.theme=t;}catch(e){}",
          }}
        />
      </head>
      <body className={`${amiri.variable} ${tajawal.variable} ${cormorant.variable} ${script.variable}`}>
        {children}
      </body>
    </html>
  );
}
