import "./globals.css";
import type { ReactNode } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ChatBotWidget } from "@/components/ChatBotWidget";
export const metadata = { title: "BookMe • Smart Booking", description: "Rezervime të mençura për Kosovë & Shqipëri" };
export default function RootLayout({children}:{children:ReactNode}){
  return (<html lang="sq"><body><Navbar/><main className="container-std">{children}</main><Footer/><ChatBotWidget/></body></html>);
}
