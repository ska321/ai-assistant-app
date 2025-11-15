// src/app/layout.js
import { Inter } from "next/font/google";
import "@/app/globals.css";
import { Providers } from "./providers";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "AI Assistant",
  description: "Your personal AI, powered by Gemini.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}