import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Christo & Dee — Save the Date | 10 June 2028",
  description:
    "Save the date for the wedding of Christo & Dee on Saturday, 10 June 2028 at The Green Moustache, North Sydney.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${jakarta.variable} scroll-smooth`}>
      <body className="font-[family-name:var(--font-jakarta)] bg-[#F5F4F2] text-[#2A2C30] antialiased selection:bg-[#6B1426] selection:text-white">
        {children}
      </body>
    </html>
  );
}