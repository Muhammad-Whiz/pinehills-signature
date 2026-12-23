import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/site/theme-provider";
import { CampaignProvider } from "@/components/site/campaign-context";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { ScrollProgress } from "@/components/site/scroll-progress";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const SITE_URL = "https://pinehills.edu.pk";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Pine Hills INAHS Abbottabad — Institute of Nursing & Allied Health Sciences",
    template: "%s · Pine Hills INAHS",
  },
  description:
    "Pine Hills Institute of Nursing & Allied Health Sciences, Abbottabad — KMU-affiliated BS Nursing, Post RN BSN, CNA, LHV, Radiology, Anesthesia, Surgical Technology & B-Pharmacy programs. Transforming healthcare education since 2021.",
  keywords: [
    "Pine Hills INAHS",
    "Nursing College Abbottabad",
    "KMU affiliated nursing",
    "BS Nursing Pakistan",
    "Allied Health Sciences Abbottabad",
    "Radiology Technology",
    "Anesthesia Technology",
    "B-Pharmacy",
  ],
  authors: [{ name: "Pine Hills INAHS" }],
  icons: {
    icon: "/real-assets/logo.png",
    apple: "/real-assets/logo.png",
  },
  openGraph: {
    title: "Pine Hills INAHS Abbottabad — Where Compassion Meets Excellence",
    description:
      "KMU-affiliated institute transforming healthcare education in Abbottabad, Pakistan. 8 programs across Nursing & Allied Health Sciences.",
    url: SITE_URL,
    siteName: "Pine Hills INAHS",
    type: "website",
    images: [{ url: "/real-assets/nursing-college.jpg", width: 1500, height: 1000 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pine Hills INAHS Abbottabad",
    description: "Where compassion meets excellence — KMU-affiliated nursing & allied health education.",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} ${plexMono.variable} font-sans antialiased bg-background text-foreground`}
      >
        <ThemeProvider>
          <CampaignProvider>
            <div className="min-h-screen flex flex-col">
              <ScrollProgress />
              <SiteHeader />
              <main className="flex-1">{children}</main>
              <SiteFooter />
            </div>
            <Toaster />
          </CampaignProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
