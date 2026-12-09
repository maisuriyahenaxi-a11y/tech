import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Tech Mahindra | Scale at Speed™ — Enterprise AI, Cloud & Digital Engineering",
  description:
    "Tech Mahindra combines human ingenuity, advanced technology, and deep industry expertise to help global and US Fortune 500 enterprises transform at Scale at Speed™.",
  keywords: [
    "Tech Mahindra",
    "Scale at Speed",
    "Enterprise AI",
    "Agentic AI",
    "Cloud Modernization",
    "Digital Engineering",
    "5G Network Services",
    "Cybersecurity",
    "Makers Lab",
  ],
  openGraph: {
    title: "Tech Mahindra | Scale at Speed™ — Enterprise Digital Transformation",
    description:
      "Global technology consulting and digital solutions partner for US enterprise leaders seeking AI-led transformation, cloud modernization, and engineering excellence.",
    type: "website",
    locale: "en_US",
    siteName: "Tech Mahindra",
    url: "https://www.techmahindra.com/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tech Mahindra | Scale at Speed™",
    description:
      "Transforming Enterprises. Accelerating Tomorrow. Global technology consulting for the AI era.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#FFFFFF] text-[#151515] selection:bg-[#E31837]/15 selection:text-[#A80F2B]">
        {children}
      </body>
    </html>
  );
}
