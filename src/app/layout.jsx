import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

export const metadata = {
  title:
    "Devananda M. S. (Devootty) — Playback Singer & Sa Re Ga Ma Pa Title Winner",
  description:
    "Official tribute portfolio for Devananda M. S. (Devootty) — Zee Keralam Sa Re Ga Ma Pa Season 3 Title Winner, Carnatic-trained vocalist, and lead voice of Devananda Collective. Crafted by fan Praveen (@praveen.vision).",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
        />
      </head>
      <body>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
