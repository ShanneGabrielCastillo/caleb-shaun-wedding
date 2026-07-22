import type { Metadata, Viewport } from "next";
import "@fontsource/great-vibes/400.css";
import "@fontsource/cormorant-garamond/300.css";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/poppins/300.css";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "./globals.css";
import { wedding } from "@/data/wedding";

const siteUrl = "https://calebandshaun.wedding";
const title = `${wedding.groom.firstName} & ${wedding.bride.firstName} — ${wedding.displayDate}`;
const description = `You are invited to the wedding of ${wedding.groom.fullName} and ${wedding.bride.fullName} on ${wedding.displayDate} at ${wedding.ceremony.name}.`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: ["wedding invitation", "Caleb Alicabo", "Shaun Trisha Joy Balansag", wedding.hashtag],
  authors: [{ name: `${wedding.groom.fullName} & ${wedding.bride.fullName}` }],
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: title,
    images: [{ url: "/images/gallery/photo-1.jpg", width: 1200, height: 630, alt: title }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/gallery/photo-1.jpg"],
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/images/icons/apple-touch-icon.png",
  },
  manifest: "/manifest.json",
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#5A3A22",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-ivory text-mocha antialiased">
        {children}

        {/*
          Hidden static form so Netlify's build-time HTML parser can detect
          and register the "rsvp" form. The real, visible form lives in
          src/components/RSVP.tsx and is rendered client-side after the
          envelope is opened, so it would otherwise be invisible to
          Netlify's form scanner. Field names must match RSVP.tsx exactly.
        */}
        <form
          name="rsvp"
          data-netlify="true"
          netlify-honeypot="bot-field"
          hidden
        >
          <input type="hidden" name="form-name" value="rsvp" />
          <input name="bot-field" />
          <input type="text" name="name" />
          <input type="radio" name="attending" value="yes" />
          <input type="radio" name="attending" value="no" />
          <select name="guests">
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
          </select>
          <textarea name="message" />
        </form>
      </body>
    </html>
  );
}
