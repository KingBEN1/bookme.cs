import "./globals.css";
import type { ReactNode } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ChatBotWidget } from "@/components/ChatBotWidget";

export const metadata = {
  title: "BookMe • Smart Booking",
  description: "Rezervime të mençura për Kosovë & Shqipëri",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="sq">
      <body className="min-h-screen flex flex-col bg-slate-950">
        
        {/* Header */}
        <Navbar />

        {/* Content (pushes footer down) */}
        <main className="container-std flex-1">
          {children}
        </main>

        {/* Footer */}
        <Footer />

        {/* Chatbot */}
        <ChatBotWidget />
        
      </body>
    </html>
  );
}
