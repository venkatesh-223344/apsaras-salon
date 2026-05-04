import { Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const playfair = Playfair_Display({
  variable: "--font-heading",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-body",
  weight: ['300', '400', '500', '600', '700'],
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://apsaras-salon.vercel.app'),
  title: "Apsara's Ladies Beauty Parlour | Secunderabad",
  description: "Your Trusted Ladies Beauty Parlour in Secunderabad. Bridal, Hair & Skin Services with Expert Care.",
  keywords: "Ladies Beauty Parlour in Secunderabad, Bridal Makeup near me, Facials in West Marredpally",
  openGraph: {
    title: "Apsara's Ladies Beauty Parlour",
    description: "Your Trusted Ladies Beauty Parlour in Secunderabad. Book an appointment today!",
    url: '/',
    siteName: "Apsara's Salon",
    locale: 'en_IN',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${playfair.variable} ${poppins.variable}`}>
      <body>
        <Navbar />
        <main style={{ minHeight: '80vh' }}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
