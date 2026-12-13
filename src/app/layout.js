
import {
  Bodoni_Moda,
  Cormorant_Garamond,
  Montserrat,
  Geist_Mono,
} from "next/font/google";

import "./globals.css";
import Navbar from "./components/layouts/navbar/Navbar";
import Footer from "./components/layouts/footer";

const bodoni = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Wonderfolks | Travel Collective",
  description:
    "Thoughtfully curated journeys, made personal.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`
        ${bodoni.variable}
        ${cormorant.variable}
        ${montserrat.variable}
        ${geistMono.variable}
        h-full antialiased
      `}
    >
      <body className="min-h-full flex flex-col font-sans">
        <Navbar/>
        {children}
        <Footer/>
      </body>
    </html>
  );
}
