import type { Metadata } from "next";
import Script from "next/script";
import { LanguageProvider } from "@/contexts/LanguageContext";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://ylia.io"),
  title: { default: "YLIA Co., Ltd. — We build and run our own products", template: "%s | YLIA Co., Ltd." },
  description:
    "YLIA builds and runs small products that help people live better. We can build yours the same way.",
  keywords: ["일리아", "YLIA", "ShapeTest", "SEEPN", "Find Korean Partners", "교회 찾기", "MindSnap", "Bookmaker", "외주 개발", "AI 도입"],
  openGraph: {
    title: "YLIA Co., Ltd.",
    description: "We build and run small products that help people live better.",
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
    <html lang="en" data-shape="crisp" data-elevation="line">
      <head>
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css" />
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/wanteddev/wanted-sans@v1.0.3/packages/wanted-sans/fonts/webfonts/variable/split/WantedSansVariable.min.css" />
      </head>
      <body className="min-h-dvh flex flex-col">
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
        <LanguageProvider>
          <Header />
          <main id="main" className="flex-1">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
