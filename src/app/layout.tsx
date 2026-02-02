import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/components/LanguageContext";
import LanguageModal from "@/components/LanguageModal";

export const metadata: Metadata = {
  title: "Architecting the Future | Cloud Portfolio",
  description: "IT Professional & CS Student transitioning to AWS cloud infrastructure.",
  openGraph: {
    title: "Architecting the Future | Cloud Portfolio",
    description: "IT Professional & CS Student transitioning to AWS cloud infrastructure.",
    url: "https://rad-vacherin-75f293.netlify.app/",
    type: "website",
    images: [
      {
        url: "/og.svg",
        width: 1200,
        height: 630,
        type: "image/svg+xml",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Architecting the Future | Cloud Portfolio",
    description: "IT Professional & CS Student transitioning to AWS cloud infrastructure.",
    images: ["/og.svg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body>
        <LanguageProvider>
          <div className="noise-bg" />
          <div className="gradient-mesh" />
          <LanguageModal />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
