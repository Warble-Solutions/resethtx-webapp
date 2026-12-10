import type { Metadata } from "next";
import { GoogleAnalytics } from '@next/third-parties/google'
import Navbar from "./components/Navbar";
import Footer from './components/Footer'
import FloatingSocials from './components/FloatingSocials'
import JsonLd from './components/JsonLd'
import { getLocalBusinessSchema } from '@/lib/schemas'
import { Cinzel, Manrope } from "next/font/google";
import "./globals.css";
import NextTopLoader from 'nextjs-toploader';
import AdminHidden from './components/AdminHidden'
import { ReservationProvider } from './context/ReservationContext'
import GlobalReservationModal from './components/GlobalReservationModal'
import { InquireProvider } from './context/InquireContext'
import GlobalInquireModal from './components/GlobalInquireModal'
import AgeGateModal from './components/AgeGateModal'

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

import { DEFAULT_OG_ALT, DEFAULT_OG_IMAGE, SITE_URL } from '@/lib/metadata'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Reset HTX | Rooftop Lounge, Cocktails & Nightlife in Midtown Houston",
    template: "%s | Reset HTX",
  },
  description:
    "Midtown Houston's indoor-outdoor rooftop lounge and cocktail bar at 606 Dennis St. Open Wednesday through Sunday for Downtown skyline views, kitchen bites, hookah, Wednesday Happy Hour, and late-night DJs.",
  keywords: [
    "Reset HTX",
    "Reset Rooftop Lounge",
    "Houston rooftop bar",
    "Midtown Houston lounge",
    "cocktails Midtown Houston",
    "rooftop bar Houston",
    "happy hour Midtown Houston",
    "private event venue Houston",
    "VIP bottle service Houston",
    "hookah lounge Midtown Houston",
    "Houston nightlife",
  ],
  authors: [{ name: "Reset HTX", url: SITE_URL }],
  creator: "Reset HTX",
  publisher: "Reset HTX",
  icons: {
    icon: '/logos/fav.png',
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Reset HTX",
    url: "/",
    title: "Reset HTX | Rooftop Lounge, Cocktails & Nightlife in Midtown Houston",
    description:
      "Midtown Houston's indoor-outdoor rooftop lounge and cocktail bar at 606 Dennis St. Downtown skyline views, kitchen bites, hookah, Wednesday Happy Hour, and late-night DJs.",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: DEFAULT_OG_ALT,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Reset HTX | Rooftop Lounge & Nightlife in Midtown Houston",
    description:
      "Downtown Houston skyline views, house cocktails, bar bites, hookah, Wednesday Happy Hour, and late-night DJs at 606 Dennis St Ste 200.",
    images: [DEFAULT_OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${cinzel.variable} ${manrope.variable} antialiased bg-black text-white selection:bg-gold-500 selection:text-black`}
      >
        <JsonLd schema={getLocalBusinessSchema()} />
        <NextTopLoader
          color="#D4AF37"
          initialPosition={0.08}
          crawlSpeed={200}
          height={3}
          crawl={true}
          showSpinner={false}
          easing="ease"
          speed={200}
          shadow="0 0 10px #D4AF37,0 0 5px #D4AF37"
        />
        <ReservationProvider>
          <InquireProvider>
            <AdminHidden>
              <AgeGateModal />
            </AdminHidden>
            <GlobalReservationModal />
            <GlobalInquireModal />
            <Navbar />
            {children}
            <AdminHidden>
              <FloatingSocials />
              <Footer />
            </AdminHidden>
          </InquireProvider>
        </ReservationProvider>
      </body>
      <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS_ID!} />
    </html>
  );
}
