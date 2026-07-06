import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Persona — Chat with AI Personas",
  description:
    "Have natural conversations with AI personalities trained on real creators. Choose a persona and start chatting.",
  keywords: ["AI", "chat", "persona", "AI chat", "creators"],
  openGraph: {
    title: "Persona — Chat with AI Personas",
    description:
      "Have natural conversations with AI personalities trained on real creators.",
    type: "website",
  },
};

export const viewport: Viewport = {
  viewportFit: 'cover',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`} data-scroll-behavior="smooth">
      <body className="bg-[#09090B] text-white">
        <TooltipProvider delay={300}>
          {children}
        </TooltipProvider>
        <Analytics />
      </body>
    </html>
  );
}
