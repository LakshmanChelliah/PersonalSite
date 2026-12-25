import type { Metadata } from "next";
import { Hubot_Sans, JetBrains_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const sans = Hubot_Sans({
  subsets: ["latin"],
  display: "swap",
  axes: ["wdth"],
  variable: "--font-sans",
  fallback: ["Segoe UI", "Helvetica Neue", "Arial"],
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono",
  fallback: ["Consolas", "ui-monospace", "monospace"],
});

const terminal = localFont({
  src: "../fonts/departure-mono.woff2",
  display: "swap",
  variable: "--font-terminal",
  fallback: ["Consolas", "ui-monospace", "monospace"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://lakshmanchelliah.ca"),
  title: {
    default: "Lakshman Chelliah, software engineer: AI agents and automation",
    template: "%s · Lakshman Chelliah",
  },
  description:
    "Software engineer in Ottawa working on agentic development and automation.",
  icons: { icon: "/icon.svg" },
  openGraph: {
    type: "website",
    locale: "en_CA",
    siteName: "Lakshman Chelliah",
    images: [{ url: "/social.png", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${mono.variable} ${terminal.variable}`}
    >
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
