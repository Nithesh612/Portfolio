import "./globals.css";
import "./styles/bootstrap.min.css";
import "./styles/swiper-bundle.css";
import "./styles/magnific-popup.css";
import "./styles/aos.css";
import "./styles/main.css";
import ScriptLoader from "./SmoothScroll/ScriptLoader";
import Scroll from "./SmoothScroll/SmoothScroll";
import Chatbot from "./chatbot/chatbot";
import { siteMetadata } from "./seo/og-tag";
import { schema } from "./seo/aeo/schema";
import { SakuraRain } from "sakura-rain/react";

export const metadata = siteMetadata;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Alex+Brush&family=Allura&family=Doto:wght@100..900&family=Great+Vibes&family=Instrument+Sans:ital,wght@0,400..700;1,400..700&family=Pinyon+Script&family=Playball&family=Plus+Jakarta+Sans:wght@600;700;800;900&family=Phudu:wght@300..900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="tw-magic-cursor" suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
        <Scroll>
          {children}
        </Scroll>
        <SakuraRain count={50} speed={0.85} zIndex={50} interactive={false} />
        <Chatbot />
        <ScriptLoader />

      </body>
    </html>
  );
}

