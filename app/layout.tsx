import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://samiksha-vedant.vercel.app"),
  title: "Samiksha & Vedant - Wedding Invitation | Mahal Pink",
  description: "Join us in celebrating the wedding of Samiksha & Vedant on Jan 29, 2027 at Harichand Marriage Hall, Amravati.",
  openGraph: {
    title: "Samiksha & Vedant - Wedding Invitation",
    description: "Friday, January 29, 2027 - Harichand Marriage Hall, Amravati.",
    images: [
      {
        url: "/photos/1.webp",
        width: 1200,
        height: 630,
        alt: "Samiksha & Vedant",
      },
    ],
  },
  icons: {
    icon: "/mahal-pink/medallion-gate.webp",
    apple: "/mahal-pink/medallion-gate.webp",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#7d2732",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen flex justify-center bg-[#1c1917]">
        {children}
      </body>
    </html>
  );
}

