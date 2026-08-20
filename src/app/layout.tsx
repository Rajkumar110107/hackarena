import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MentorChatDrawer } from "@/components/learning/MentorChatDrawer";

export const metadata: Metadata = {
  title: "HackArena | Production Cybersecurity Practice & WebSecLab Platform",
  description:
    "LeetCode/SkillRack-style ethical hacking practice platform with integrated interactive WebSecLab modules for web application security.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-arena-bg text-arena-text min-h-screen flex flex-col antialiased selection:bg-arena-lime selection:text-black">
        <Navbar />
        {children}
        <MentorChatDrawer />
        <Footer />
      </body>
    </html>
  );
}
