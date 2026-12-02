import { Space_Grotesk, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import SmoothScroll from '@/components/SmoothScroll/SmoothScroll';
import CustomCursor from '@/components/CustomCursor/CustomCursor';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL("https://saifulkabirchowdhury.vercel.app"),

  title: {
    default: "Saiful Kabir Chowdhury | Full Stack & Shopify Developer",
    template: "%s | Saiful Kabir Chowdhury",
  },

  description:
    "Saiful Kabir Chowdhury is a Full Stack Developer & Shopify Expert building fast, conversion-focused Shopify stores and Next.js web apps for global clients.",

  keywords: [
    "Saiful Kabir Chowdhury",
    "Full Stack Developer",
    "Shopify Developer",
    "Shopify Expert",
    "Shopify Store Developer",
    "Next.js Developer",
    "React Developer",
    "Remote Full Stack & Shopify Developer",
    "Freelance Shopify Developer",
    "Hire Shopify Developer",
  ],

  authors: [
    {
      name: "Saiful Kabir Chowdhury",
      url: "https://saifulkabirchowdhury.vercel.app",
    },
  ],

  creator: "Saiful Kabir Chowdhury",
  publisher: "Saiful Kabir Chowdhury",

  category: "technology",

  alternates: {
    canonical: "/",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  openGraph: {
    title: "Saiful Kabir Chowdhury | Full Stack & Shopify Developer",
    description:
      "Saiful Kabir Chowdhury is a Full Stack Developer & Shopify Expert building fast, conversion-focused Shopify stores and Next.js web apps for global clients.",
    url: "https://saifulkabirchowdhury.vercel.app",
    siteName: "Saiful Kabir Chowdhury",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/images/dp.jpg",
        width: 1200,
        height: 630,
        alt: "Saiful Kabir Chowdhury – Full Stack & Shopify Developer",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Saiful Kabir Chowdhury | Full Stack & Shopify Developer",
    description:
      "Saiful Kabir Chowdhury is a Full Stack Developer & Shopify Expert building fast, conversion-focused Shopify stores and Next.js web apps for global clients.",
    images: ["/images/dp.jpg"],
  },

  icons: {
    icon: [
      { url: "/images/favicon.png", type: "image/png" },
    ],
    shortcut: "/images/favicon.png",
    apple: "/images/favicon.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning className={`dark ${spaceGrotesk.variable} ${plusJakarta.variable}`}>
      <body suppressHydrationWarning className="bg-[#070709] text-zinc-100 antialiased selection:bg-purple-500 selection:text-white">
        <SmoothScroll>
          <CustomCursor />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
