import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import WhatsAppButton from "@/components/WhatsAppButton";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-archivo",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Living4Fans — Aufbereitete Möbelklassiker in Wunschfarbe",
    template: "%s — Living4Fans",
  },
  description:
    "Living4Fans gestaltet persönliche Statement-Pieces aus gebrauchten Komponenten bewährter Möbelklassiker — neu pulverbeschichtet in deiner RAL-Wunschfarbe. Showroom in Steinfeld (Oldb.), persönliche Lieferung mit Aufbau.",
};

export const viewport: Viewport = {
  themeColor: "#f6f1eb",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de" className={archivo.variable}>
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <WhatsAppButton />
      </body>
    </html>
  );
}
