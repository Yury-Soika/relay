import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://relay.plex.ee";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Relay — Make operational work visible", template: "%s | Relay" },
  description: "A fictional operations platform concept by Plex for controlled AI-assisted intake, approval, routing, and audit.",
  robots: { index: true, follow: true },
  openGraph: {
    title: "Relay",
    description: "A fictional operations platform concept by Plex.",
    url: siteUrl,
    siteName: "Relay",
    type: "website",
  },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#07100f" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
