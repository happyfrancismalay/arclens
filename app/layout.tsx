import type { Metadata } from "next";
import "./globals.css";
import Navigation from "@/components/Navigation";

export const metadata: Metadata = {
  title: "ArcLens — The Intelligence Layer for Asia's Collectors",
  description:
    "Gallery-artist relationship graph, auction analytics, and heat index for Asia-Pacific art collectors.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-canvas text-body">
        <Navigation />
        <main className="pt-16">{children}</main>
      </body>
    </html>
  );
}
