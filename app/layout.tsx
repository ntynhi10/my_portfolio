import type { Metadata } from "next";
import "./fonts.css";
import "./globals.css";
import { profile } from "@/data/portfolio";
import { HomeIntroNavigation } from "@/components/home-intro-navigation";

export const metadata: Metadata = {
  title: { default: profile.name + " | Business Analyst Portfolio", template: "%s | " + profile.name },
  description: "Aspiring Business Analyst portfolio featuring requirements analysis, process modeling and systems analysis coursework.",
  openGraph: {
    title: profile.name + " | Business Analyst Portfolio",
    description: "Academic business analysis projects and systems analysis coursework.",
    type: "website",
  },
  icons: { icon: "/icon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="font-heading font-body">
      <body>
        <HomeIntroNavigation />
        {children}
      </body>
    </html>
  );
}
