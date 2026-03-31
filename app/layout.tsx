import type { Metadata } from "next";
import { Inter, Newsreader,UnifrakturMaguntia } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  style: ["normal", "italic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const nytFont = UnifrakturMaguntia({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-nyt', // This creates a CSS variable we can use
});

export const metadata: Metadata = {
  title: "The Archer | Premium Digital Curator",
  description: "Premium curated news and analysis",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
        />
      </head>
      <body className={`${inter.variable} ${nytFont.variable} ${newsreader.variable} font-body selection:bg-primary-container/30`}>
        {children}
      </body>
    </html>
  );
}
