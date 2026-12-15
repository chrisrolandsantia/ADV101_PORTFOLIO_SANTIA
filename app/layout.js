import { IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "../components/ThemeProvider";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const plex = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: "Chris Roland D. Santia | Portfolio",
  description: "Personal portfolio website built with Next.js and Tailwind CSS.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${plex.className} flex min-h-screen flex-col bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100`}
      >
        <ThemeProvider>
          <Navbar brand="My Portfolio" />
          <main className="mx-auto w-full max-w-4xl flex-1 px-6 pb-20 pt-36">
            {children}
          </main>
          <Footer owner="Chris Roland D. Santia" />
        </ThemeProvider>
      </body>
    </html>
  );
}