import { Archivo } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

export const metadata = {
  title: "Mirshad Ahamed, Full Stack Developer",
  description:
    "Portfolio of Mirshad Ahamed, a full stack developer in Sri Lanka building web and mobile applications.",
};

export const viewport = { themeColor: "#07090c" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={archivo.variable}>
      <body>{children}</body>
    </html>
  );
}
