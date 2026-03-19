import type { Metadata } from "next";
import { Playfair_Display, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "700", "800", "900"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Asadullah | Full-Stack Software Engineer",
  description: "Full-Stack Software Engineer specializing in React, Next.js, Node.js, Laravel, Flutter & AI. Building scalable, production-ready solutions for web and mobile.",
  keywords: [
    "Full-Stack Developer", "Software Engineer", "Web Developer", "Mobile Developer", 
    "React", "Next.js", "Node.js", "TypeScript", "Flutter", "Laravel", "AI Integration",
    "Asadullah", "Portfolio", "Freelance Developer"
  ],
  authors: [{ name: "Asadullah" }],
  creator: "Asadullah",
  publisher: "Asadullah",
  metadataBase: new URL(" http://localhost:3000"),
  icons: {
    icon: "/logo.jpg",
    shortcut: "/logo.jpg",
    apple: "/logo.jpg",
  },
  openGraph: {
    title: "Asadullah | Full-Stack Software Engineer",
    description: "Full-Stack Software Engineer specializing in React, Next.js, Node.js, Laravel, Flutter & AI.",
    url: " http://localhost:3000",
    siteName: "Asadullah Portfolio",
    images: [
      {
        url: "/logo.jpg",
        width: 1200,
        height: 630,
        alt: "Asadullah - Full-Stack Software Engineer"
      }
    ],
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Asadullah | Full-Stack Software Engineer",
    description: "Full-Stack Software Engineer specializing in React, Next.js, Node.js, Laravel, Flutter & AI.",
    images: ["/logo.jpg"],
    creator: "@asadullah"
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1
    }
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
