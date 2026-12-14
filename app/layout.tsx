import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Inmortales Movilidad Académica",
  description: "Sistema de gestión de convocatorias internacionales",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <nav className="border-b bg-white">
          <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
            <Link href="/" className="font-bold text-lg">
              Inmortales
            </Link>
            <div className="flex gap-6 text-sm">
              <Link href="/convocatorias" className="hover:text-blue-600">
                Convocatorias
              </Link>
              <Link href="/postular" className="hover:text-blue-600">
                Postular
              </Link>
              <Link href="/postulaciones" className="hover:text-blue-600">
                Ver postulaciones
              </Link>
            </div>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}
