import { DM_Serif_Display, Manrope } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/MotionSystem";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

const dmSerif = DM_Serif_Display({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-dm-serif",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata = {
  title: {
    default:
      "Interior Business Growth Hub (IBGH) | Mentoring by Aparna Venreddy",
    template: "%s | Interior Business Growth Hub",
  },
  description:
    "Profit. Control. Growth. Built on 17+ years of interior industry experience. Practical mentoring for interior professionals, businesses and homeowners.",
  openGraph: {
    title: "Interior Business Growth Hub (IBGH) | Aparna Venreddy",
    description:
      "Better Knowledge. Stronger Professionals. Smarter Businesses. Informed Homeowners.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${dmSerif.variable} ${manrope.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-ivory text-charcoal antialiased">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <MotionProvider>
          <SiteHeader />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </MotionProvider>
      </body>
    </html>
  );
}
