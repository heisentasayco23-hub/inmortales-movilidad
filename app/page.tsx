export const instant = false;

import Link from "next/link";
import { prisma } from "@/lib/db";

export default async function HomePage() {
  const total = await prisma.convocatoria.count({
    where: { estado: "publicada" },
  });

  return (
    <div className="max-w-3xl mx-auto p-6 text-center">
      <div className="mt-14 mb-4">
        <span className="badge-destacado">
          Universidad Autónoma de Ica · UAI
        </span>
      </div>
      <h1 className="text-3xl sm:text-4xl font-bold text-[#0F3D91]">
        Sistema de Movilidad Académica
      </h1>
      <p className="text-[#64748B] mt-4 text-base max-w-xl mx-auto">
        Centraliza convocatorias internacionales, calcula costos estimados y
        verifica tu elegibilidad académica antes de postular.
      </p>

      <div className="mt-6 inline-flex items-center gap-2 bg-[#EEF3FA] border border-[#B2B2B2]/50 px-4 py-2 rounded-lg">
        <span className="w-2.5 h-2.5 rounded-full bg-[#0F3D91]" aria-hidden="true" />
        <p className="text-sm text-[#0F3D91] font-semibold">
          {total} convocatorias publicadas
        </p>
      </div>

      <div className="mt-8 flex gap-4 justify-center flex-wrap">
        <Link href="/convocatorias" className="btn-primario">
          Ver convocatorias
        </Link>
        <Link href="/postular" className="btn-secundario">
          Ir a postular
        </Link>
      </div>
    </div>
  );
}
