import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BK Connect — Build Business Together",
  description:
    "Kerala's business community in one app. Meet entrepreneurs, book event passes and stalls, claim member deals and grow your business.",
  icons: { icon: "/images/bk-logo.png" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#00696f",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
