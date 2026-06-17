import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://canopytreeandlawn.com"),
  title: {
    default: "Canopy Tree & Lawn Care | Professional Tree Services in Stoughton, MA",
    template: "%s | Canopy Tree & Lawn Care",
  },
  description:
    "ISA Certified Arborist serving Stoughton, Canton, Braintree, and surrounding South Shore communities. Expert tree trimming, removal, stump grinding, and emergency services. Free estimates.",
  keywords: [
    "tree service", "tree removal", "tree trimming", "arborist",
    "stump grinding", "Stoughton MA", "South Shore",
    "ISA certified arborist", "emergency tree service",
  ],
  openGraph: { type: "website", locale: "en_US", siteName: "Canopy Tree & Lawn Care" },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `if(!window.ethereum){Object.defineProperty(window,'ethereum',{value:undefined,writable:true,configurable:true})}` }} />
      </head>
      <body className="antialiased bg-background text-foreground">
        <ClerkProvider>
          {children}
        </ClerkProvider>
      </body>
    </html>
  );
}
