import type { Metadata } from "next";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/inter";
import "@fontsource/space-mono/400.css";
import "@fontsource/space-mono/700.css";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import ScrollProgress from "@/components/effects/ScrollProgress";
import MouseGlow from "@/components/effects/MouseGlow";

export const metadata: Metadata = {
  title: "Shraavani Tople — Engineer & Developer",
  description: "M.Tech Electronics & Telecommunication at VJTI Mumbai. Building autonomous systems, full-stack products, and open-source tools.",
  twitter: { card: "summary_large_image", creator: "@shraavani___" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ScrollProgress />
        <MouseGlow />
        <Navbar />
        <main style={{ position: "relative", zIndex: 1 }}>{children}</main>
      </body>
    </html>
  );
}
