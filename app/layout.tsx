import type { Metadata } from "next";
import { base } from "@/lib/url";
import localFont from "next/font/local";
const inter = localFont({
  src: "../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--inter",
});
const space = localFont({
  src: "../node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2",
  weight: "300 700",
  variable: "--space",
});
const mono = localFont({
  src: "../node_modules/@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--geist",
  preload: false,
});
import "./globals.css";
import "./sports.css";
const title = "Aman Patel | Data Science, Analytics & Technology";
const description =
  "Aman Patel is a Computer Science and Data Science student at Purdue University exploring machine intelligence, data analytics, AI, healthcare technology, and information technology.";
export const metadata: Metadata = {
  title,
  description,
  metadataBase: base,
  openGraph: { title, description, type: "website", url: base },
  twitter: { card: "summary_large_image", title, description },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={[inter.variable, space.variable, mono.variable].join(" ")}
    >
      <body>{children}</body>
    </html>
  );
}
