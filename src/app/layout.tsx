import type React from "react";
import "./globals.css";
import type { Metadata } from "next";
import { Newsreader, Inter } from "next/font/google";
import Analytics from "../components/Analytics";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const serif = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--serif",
});
const sans = Inter({ subsets: ["latin"], variable: "--sans" });

export const metadata: Metadata = {
  metadataBase: new URL("https://shankhadeep.dev"),
  title: "Shankhadeep Dey - Software Engineer",
  description:
    "Portfolio of Shankhadeep Dey, showcasing projects, skills, and experience in video processing, backend systems and developer tools.",
  openGraph: {
    title: "Shankhadeep Dey - Software Engineer",
    description:
      "Explore the projects and skills of Shankhadeep Dey, a software engineer building video editing tools.",
    url: "https://shankhadeep.dev",
    siteName: "Shankhadeep Dey Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shankhadeep Dey - Software Engineer",
    description:
      "Explore the projects and skills of Shankhadeep Dey, a software engineer building video editing tools.",
    creator: "@Iamshankhadeep",
  },
  icons: {
    icon: "/logo.svg",
  },
};

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <html lang="en">
      <body className={`${serif.variable} ${sans.variable} antialiased`}>
        <Header />
        <main>{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
};

export default Layout;
