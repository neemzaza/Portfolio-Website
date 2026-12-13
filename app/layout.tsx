import type { Metadata } from "next";
import { JetBrains_Mono, Playfair } from "next/font/google";
import "bootstrap-icons/font/bootstrap-icons.css";
import Footer from "./components/footer/Footer";
import Navbar from "./components/navbar/Navbar";
import { getContacts } from "./lib/portfolio";
import "./globals.css";

const playfair = Playfair({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sarut's Portfolio",
  description: "This is website that show my projects.",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const contacts = await getContacts();

  return (
    <html
      lang="en"
      className={`
        ${playfair.variable} ${jetbrainsMono.variable}
        dark antialiased scroll-smooth
        h-full
      `.trim()}
    >
      <body
        className="
          flex flex-col
          min-h-full gap-2.5 pb-8 bg-grid
        "
      >
        <Navbar />
        {children}
        <Footer contacts={contacts} />
      </body>
    </html>
  );
}
