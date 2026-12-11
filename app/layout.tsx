import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/navigation/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { FavoritesProvider } from "@/components/shared/FavoritesContext";
import { ImmersiveProvider } from "@/components/shared/ImmersiveContext";
import { ArchitecturalPreloader } from "@/components/shared/ArchitecturalPreloader";
import { ConversionDock } from "@/components/shared/ConversionDock";
import { FloatingPropertySearch } from "@/components/shared/FloatingPropertySearch";
import { ScrollProgressRail } from "@/components/shared/MotionPrimitives";
import { ArchitecturalCursor } from "@/components/shared/ArchitecturalCursor";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.sunfloragroup.com"),
  title: {
    default: "SUNFLORA GROUP | Where Life Finds Its Address",
    template: "%s | SUNFLORA GROUP",
  },
  description:
    "Premier residential and commercial builder and property developer in Ahmedabad, Gujarat by SUNFLORA GROUP. Explore our residential towers, courtyard villas, commercial developments, and 3D walkthroughs.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "SUNFLORA GROUP",
    title: "SUNFLORA GROUP | Where Life Finds Its Address",
    description:
      "Premier residential and commercial builder and property developer in Ahmedabad, Gujarat by SUNFLORA GROUP.",
    images: [{ url: "/images/hero-architecture.jpg", width: 1200, height: 630 }],
  },
  icons: {
    icon: [
      { url: "/branding/favicon/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/branding/favicon/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/branding/favicon/apple-touch-icon.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-canvas text-brand-black antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "HomeAndConstructionBusiness",
              name: "SUNFLORA GROUP",
              url: "https://www.sunfloragroup.com",
              logo: "https://www.sunfloragroup.com/branding/social/sunflora-group-avatar-1024.png",
              description:
                "Residential and commercial builder and property developer crafting architectural developments across Ahmedabad, Gujarat.",
              slogan: "Where Life Finds Its Address.",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Ahmedabad",
                addressRegion: "GJ",
                addressCountry: "IN",
              },
            }),
          }}
        />
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <ImmersiveProvider>
          <ArchitecturalPreloader />
          <ScrollProgressRail />
          <ArchitecturalCursor />
          <FavoritesProvider>
            <SiteHeader />
            <main id="main-content" tabIndex={-1} className="flex-1">
              {children}
            </main>
            <SiteFooter />
            <ConversionDock />
            <FloatingPropertySearch />
          </FavoritesProvider>
        </ImmersiveProvider>
      </body>
    </html>
  );
}
