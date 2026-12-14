export const instant = false;

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import Image from "next/image";
import { cookies } from "next/headers";
import { verificar } from "@/lib/auth";
import { BotonLogout } from "@/components/BotonLogout";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "UAI Global 2027 — Movilidad Académica | Universidad Autónoma de Ica",
  description:
    "Sistema web de gestión de movilidad académica nacional e internacional. Convocatorias 2027, calculadora de presupuesto, semáforo de viaje y derivaciones inclusivas.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const token = (await cookies()).get("session")?.value;
  const sesion = verificar(token);

  return (
    <html lang="es">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#F8FAFC] text-[#1E293B] min-h-screen flex flex-col`}
      >
        <div className="h-1.5 w-full bg-gradient-to-r from-[#0F3D91] via-[#C8102E] to-[#B2B2B2]" />

        <header className="bg-[#0F3D91] text-white shadow-md">
          <nav className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
            <Link
              href="/"
              className="font-bold text-lg tracking-tight flex items-center gap-3"
            >
              <div className="bg-white p-1.5 rounded-md shadow-sm flex items-center">
                <Image
                  src="/logo-uai.png"
                  alt="Logo de la Universidad Autónoma de Ica"
                  width={130}
                  height={36}
                  className="h-7 w-auto object-contain"
                  priority
                />
              </div>
              <span className="hidden sm:inline text-white font-semibold">
                UAI Global 2027
              </span>
            </Link>

            <div className="flex gap-5 text-sm font-medium items-center">
              <Link
                href="/convocatorias"
                className="hover:text-[#E2E8F0] transition-colors"
              >
                Convocatorias
              </Link>
              <Link
                href="/postular"
                className="hover:text-[#E2E8F0] transition-colors"
              >
                Postular
              </Link>
              <Link
                href="/postulaciones"
                className="hover:text-[#E2E8F0] transition-colors"
              >
                Ver postulaciones
              </Link>

              {sesion?.rol === "administrador" && (
                <Link
                  href="/admin"
                  className="hover:text-[#E2E8F0] transition-colors"
                >
                  Admin
                </Link>
              )}

              {sesion ? (
                <div className="flex items-center gap-2">
                  <span className="bg-white text-[#0F3D91] px-3 py-1 rounded-full text-xs font-bold uppercase border border-[#B2B2B2]">
                    {sesion.rol}
                  </span>
                  <BotonLogout />
                </div>
              ) : (
                <Link
                  href="/login"
                  className="bg-[#C8102E] text-white font-semibold px-4 py-1.5 rounded-md hover:bg-[#9E0B23] transition-colors"
                >
                  Ingresar
                </Link>
              )}
            </div>
          </nav>
        </header>

        <main className="flex-1">{children}</main>

        <footer className="bg-[#0F3D91] text-white border-t-4 border-[#C8102E]">
          <div className="max-w-5xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#E2E8F0]">
            <div className="flex items-center gap-2">
              <span className="font-bold text-white">UNIVERSIDAD AUTÓNOMA DE ICA</span>
              <span>·</span>
              <span>LIBERTAS · ETHICA · DILIGENTIA</span>
            </div>
            <div>
              Hackathon de Sistemas UAI 2026 · Equipo Inmortales
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
