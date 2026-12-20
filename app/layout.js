import "./globals.css";
import { Archivo, Source_Sans_3 } from "next/font/google";
import { IssuesProvider } from "@/context/IssuesContext";
import Navbar from "@/components/Navbar";
import { Comfortaa, Nunito } from "next/font/google";
const head = Comfortaa({ subsets: ["latin"], variable: "--font-head", weight: ["600", "700"] });
const body = Nunito({ subsets: ["latin"], variable: "--font-body" });
export const metadata = { title: "CivicLens: report and track local issues" };
export const viewport = { width: "device-width", initialScale: 1 };
export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${head.variable} ${body.variable}`}>
      <body className="font-sans min-h-screen">
        <IssuesProvider>
          <Navbar />
          <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
        </IssuesProvider>
      </body>
    </html>
  );
}
