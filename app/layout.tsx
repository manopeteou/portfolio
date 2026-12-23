import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { ChatLauncher } from "@/components/chat/ChatLauncher";
import { ChatProvider } from "@/components/chat/ChatProvider";
import { ChatWindow } from "@/components/chat/ChatWindow";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});
const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Manassé PETEOU — Full-Stack Developer & AI Builder",
  description:
    "I design, build, and ship AI-powered web applications from scratch.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${playfairDisplay.variable} h-full antialiased`}>
      <body className="min-h-full font-sans">
        <ChatProvider>
          {children}
          <ChatLauncher />
          <ChatWindow />
        </ChatProvider>
      </body>
    </html>
  );
}
