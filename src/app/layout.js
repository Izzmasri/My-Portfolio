import { Inter } from "next/font/google";
import "./globals.css";
import clsx from "clsx";
import FireFliesBackground from "@/components/FireFliesBackground";
import Sound from "@/components/Sound";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata = {
  title: {
    template: "IZZEDDIN MASRI Portfolio | %s",
    default: "IZZEDDIN MASRI Portfolio",
  },
  description:
    "Welcome to IZZEDDIN MASRI's portfolio — a showcase of creativity, modern web design, and technical expertise. Built with Next.js, Tailwind CSS, and Framer Motion, this portfolio reflects a passion for interactive and visually stunning digital experiences.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={clsx(
          inter.variable,
          "bg-background text-foreground font-inter"
        )}
      >
        {children}
        <FireFliesBackground />
        <Sound />
        <div id="my-modal" />
      </body>
    </html>
  );
}
