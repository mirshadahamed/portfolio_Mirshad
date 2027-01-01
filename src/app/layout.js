import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const sans = Geist({ variable: "--font-sans", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--font-mono", subsets: ["latin"] });

export const metadata = {
  title: "Mirshad Ahamed, Full Stack Developer",
  description:
    "Portfolio of Mirshad Ahamed, a full stack developer in Sri Lanka building web and mobile applications.",
};

export const viewport = { themeColor: "#0d0f11" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
