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
  description: "",
  openGraph: {
    title: "Shraavani Tople — Engineer & Developer",
    description: "",
    url: "https://shraavanitople.github.io/",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    creator: "@shraavani___",
    title: "Shraavani Tople — Engineer & Developer",
    description: "",
  },
  robots: { index: true, follow: true, googleBot: { "max-snippet": -1 } },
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
