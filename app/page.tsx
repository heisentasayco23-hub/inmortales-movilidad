export const instant = false;

import Link from "next/link";
import { prisma } from "@/lib/db";

export default async function HomePage() {
  const total = await prisma.convocatoria.count({
    where: { estado: "publicada" },
  });

  return (
    <div className="max-w-4xl mx-auto p-6 text-center">
      <div className="mt-12 mb-4">
        <span className="badge-destacado">
          UAI Global 2027 · #MovilidadAUnClic
        </span>
      </div>

      <h1 className="text-3xl sm:text-4xl font-bold text-[#0F3D91]">
        Movilidad Académica 2027
      </h1>

      <p className="text-[#64748B] mt-4 text-base max-w-2xl mx-auto">
        Sedes Chincha, Ica y Huacho. Un solo portal para explorar convocatorias
        nacionales e internacionales, calcular tu presupuesto, verificar tu
        semáforo de elegibilidad y postular en 4 pasos verificables.
      </p>

      <div className="mt-6 inline-flex items-center gap-2 bg-[#EEF3FA] border border-[#B2B2B2]/50 px-4 py-2 rounded-lg">
        <span className="w-2.5 h-2.5 rounded-full bg-[#C8102E]" aria-hidden="true" />
        <p className="text-sm text-[#0F3D91] font-semibold">
          {total} convocatorias 2027 abiertas (marzo y julio)
        </p>
      </div>

      <div className="mt-8 flex gap-4 justify-center flex-wrap">
        <Link href="/convocatorias" className="btn-primario">
          Explorar convocatorias 2027 →
        </Link>
        <Link href="/postular" className="btn-secundario">
          ¿Puedo viajar? · Ver semáforo
        </Link>
      </div>

      {/* 4 pasos del flujo propuesto en el mockup */}
      <div className="mt-14 grid grid-cols-1 sm:grid-cols-4 gap-3 text-left">
        <div className="card p-4 border-t-4 border-t-[#0F3D91]">
          <p className="text-xs font-bold text-[#C8102E]">PASO 1</p>
          <p className="font-semibold text-[#0F3D91] mt-1">Listado con filtros</p>
          <p className="text-xs text-[#64748B] mt-1">
            País, nivel, semestre y sede.
          </p>
        </div>
        <div className="card p-4 border-t-4 border-t-[#0F3D91]">
          <p className="text-xs font-bold text-[#C8102E]">PASO 2</p>
          <p className="font-semibold text-[#0F3D91] mt-1">Ficha de detalle</p>
          <p className="text-xs text-[#64748B] mt-1">
            Homologación, costos y accesibilidad.
          </p>
        </div>
        <div className="card p-4 border-t-4 border-t-[#0F3D91]">
          <p className="text-xs font-bold text-[#C8102E]">PASO 3</p>
          <p className="font-semibold text-[#0F3D91] mt-1">Calculadora + semáforo</p>
          <p className="text-xs text-[#64748B] mt-1">
            Presupuesto y compuertas duras.
          </p>
        </div>
        <div className="card p-4 border-t-4 border-t-[#0F3D91]">
          <p className="text-xs font-bold text-[#C8102E]">PASO 4</p>
          <p className="font-semibold text-[#0F3D91] mt-1">Postulación y consulta</p>
          <p className="text-xs text-[#64748B] mt-1">
            Sin contraseña, Ley 29733.
          </p>
        </div>
      </div>
    </div>
  );
}
