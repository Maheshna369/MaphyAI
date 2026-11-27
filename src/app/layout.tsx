import type { Metadata } from "next";
import { Inter } from "next/font/google";
// @ts-ignore: Side-effect import for global CSS
import "./globals.css";
import SmoothScroll from "./SmootScroll";
import { Toaster } from "sonner";
import { UserProvider } from "../contexts/user.context";
import { AdminProvider } from "../contexts/admin.context";
import { UserRequestsProvider } from "../contexts/request.context";

export const metadata: Metadata = {
  metadataBase: new URL("https://maheshnayak.me"),

  applicationName: "MaphyAI",

  title: {
    default: "MaphyAI | Websites, AI Chatbots & Business Automation",
    template: "%s | MaphyAI",
  },

  description:
    "MaphyAI builds modern, high-performance websites, intelligent AI chatbots, and business automation solutions. Grow your business with smart digital experiences, lead generation, and custom web applications.",

  keywords: [
    "MaphyAI",
    "Maphy AI",
    "Mahesh Nayak",
    "AI Chatbot Development",
    "Website Development",
    "Business Automation",
    "AI Solutions",
    "Custom Web Applications",
    "Next.js Development",
    "Business Website Design",
    "Lead Generation",
    "AI Chatbot Integration",
    "Web Development Services",
    "SaaS Development",
    "Digital Solutions",
  ],

  authors: [
    {
      name: "Mahesh Kumar Nayak",
      url: "https://maheshnayak.me",
    },
  ],

  creator: "Mahesh Kumar Nayak",
  publisher: "MaphyAI",

  category: "technology",

  alternates: {
    canonical: "https://maheshnayak.me",
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://maheshnayak.me",
    siteName: "MaphyAI",
    title: "MaphyAI | Smart Websites & AI-Powered Business Solutions",
    description:
      "Transform your business with high-performance websites, intelligent AI chatbots, custom web applications, and powerful automation solutions.",
  },

  twitter: {
    card: "summary_large_image",
    title: "MaphyAI | Websites, AI Chatbots & Automation",
    description:
      "Modern websites, intelligent AI chatbots, and business automation solutions designed to help your business grow.",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};


const inter = Inter({
  subsets: ["latin"],
});
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Toaster position="top-right" richColors />
        <AdminProvider>
          <UserProvider>
            <UserRequestsProvider>
              <SmoothScroll>
                {/* <svg width="0" height="0" className="absolute">
            <defs>
              <clipPath id="pricingCardClip" clipPathUnits="objectBoundingBox">
                <path
                  d="
        M0,0 
        H0.76 
        Q0.88,0 0.94,0.06 
        Q1,0.12 1,0.22 
        V1 
        H0 
        Z
      "
                />
              </clipPath>
            </defs>
          </svg> */}
                {children}
              </SmoothScroll>
            </UserRequestsProvider>
          </UserProvider>
        </AdminProvider>
      </body>
    </html>
  );
}
