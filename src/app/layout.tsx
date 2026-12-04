import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "YLIA Co., Ltd. — Your Life Is Alive",
  description:
    "A company creating connections through technology, education, media, and publishing so small businesses, individuals, and enterprises can live better.",
  keywords: ["일리아", "YLIA", "SEEPN", "FKP", "Find Korean Partners", "ShapeTest", "바라미디어", "트루스앤미"],
  openGraph: {
    title: "YLIA Co., Ltd.",
    description: "Your Life Is Alive",
    url: "https://ylia.io",
    siteName: "YLIA",
    locale: "en_US",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} scroll-smooth antialiased`}
    >
      <body className="bg-white text-[var(--color-text)]">
        <Script
          id="gtm"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-5GZFXLXB');`,
          }}
        />
        <Script
          id="umami"
          src="https://stats.ylia.io/yl.js"
          data-website-id="577cff96-a3a1-48c7-941c-03703336cf4a"
          strategy="afterInteractive"
        />
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-5GZFXLXB"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {children}
      </body>
    </html>
  );
}
