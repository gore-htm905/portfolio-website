import type { Metadata, Viewport } from "next";
import "./globals.css";
import { CustomCursor } from "@/components/ui/CustomCursor";

export const metadata: Metadata = {
  title: "Vedant Gore | ENTC Engineer, Full-Stack Developer & AI Enthusiast",
  description: "Portfolio of Vedant Gore, a B.Tech Electronics and Telecommunication Engineering student at PCCOE Pune building full-stack web applications, Agentic AI workflows, and engineering simulations.",
  applicationName: "Vedant Gore Portfolio",
  authors: [{ name: "Vedant Gore" }],
  keywords: ["Vedant Gore", "PCCOE", "ENTC", "Full-stack developer", "Agentic AI", "LangChain", "LangGraph", "Portfolio"],
  openGraph: {
    type: "website",
    locale: "en_IN",
    title: "Vedant Gore | ENTC Engineer, Full-Stack Developer & AI Enthusiast",
    description: "Electronics & Telecommunication Engineering student at PCCOE, Pune building full-stack applications, intelligent AI agents, and engineering simulations.",
    siteName: "Vedant Gore Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vedant Gore | ENTC Engineer, Full-Stack Developer & AI Enthusiast",
    description: "Electronics & Telecommunication Engineering student at PCCOE, Pune building full-stack applications, intelligent AI agents, and engineering simulations.",
  },
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#f8fafc",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="custom-cursor-active">
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}

