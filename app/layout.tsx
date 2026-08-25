import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const viewport: Viewport = {
  themeColor: "#07090E",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: "XYNORA — Creating What's Next | Digital Growth Company",
  description:
    "XYNORA is a premier digital growth company helping ambitious businesses build, launch, and scale through strategy, design, technology, and marketing.",
  keywords: [
    "XYNORA",
    "Digital Growth Company",
    "Brand & Identity Design",
    "High-Performance Web Experiences",
    "Digital Products",
    "Technology Solutions",
    "Growth & Marketing Strategy",
    "Next.js Agency",
  ],
  authors: [{ name: "XYNORA" }],
  creator: "XYNORA",
  publisher: "XYNORA",
  metadataBase: new URL("https://xynora.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "XYNORA — Creating What's Next",
    description:
      "We're more than just another agency—we're your growth partner. Transforming ambitious ideas into measurable digital scale.",
    url: "https://xynora.com",
    siteName: "XYNORA",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "XYNORA — Digital Growth Company",
    description:
      "Creating What's Next. Strategy, Design, Technology, and Growth.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

import { ChatbotWidget } from "@/components/Chatbot/ChatbotWidget";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "XYNORA",
    "url": "https://xynora.com",
    "logo": "https://xynora.com/logo.png",
    "description": "Digital growth company creating powerful brands, high-performing websites, smarter digital products, and technology solutions.",
    "slogan": "Creating What's Next.",
    "contactPoint": {
      "@type": "ContactPoint",
      "email": "hello@xynora.com",
      "contactType": "customer service"
    }
  };

  return (
    <html lang="en" className={`${plusJakartaSans.variable} scroll-smooth`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased bg-obsidian-950 text-slate-100 selection:bg-brand-600 selection:text-white">
        {children}
        {/* Global Corner AI Assistant Chatbot */}
        <ChatbotWidget />
      </body>
    </html>
  );
}
