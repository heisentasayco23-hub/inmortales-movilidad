export const instant = false;

import { prisma } from "@/lib/db";
import Link from "next/link";

export default async function ConvocatoriasPage({
  searchParams,
}: {
  searchParams: Promise<{ pais?: string; nivel?: string }>;
}) {
  const { pais, nivel } = await searchParams;

  const convocatorias = await prisma.convocatoria.findMany({
    where: {
      estado: "publicada",
      ...(nivel ? { nivel } : {}),
      ...(pais ? { universidad: { pais: { nombre: pais } } } : {}),
    },
    include: {
      universidad: { include: { pais: true } },
    },
    orderBy: { fechaInicio: "asc" },
  });

  const paises = await prisma.pais.findMany({
    orderBy: { nombre: "asc" },
  });

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Convocatorias disponibles</h1>

      <div className="flex gap-4 mb-6 flex-wrap">
        <div className="flex gap-2 items-center">
          <span className="text-sm text-gray-600">País:</span>
          <Link
            href="/convocatorias"
            className={`px-3 py-1 rounded text-sm ${
              !pais ? "bg-blue-600 text-white" : "bg-gray-100"
            }`}
          >
            Todos
          </Link>
          {paises.map((p) => (
            <Link
              key={p.id}
              href={`/convocatorias?pais=${encodeURIComponent(p.nombre)}${nivel ? `&nivel=${nivel}` : ""}`}
              className={`px-3 py-1 rounded text-sm ${
                pais === p.nombre ? "bg-blue-600 text-white" : "bg-gray-100"
              }`}
            >
              {p.nombre}
            </Link>
          ))}
        </div>

        <div className="flex gap-2 items-center">
          <span className="text-sm text-gray-600">Nivel:</span>
          {["pregrado", "posgrado"].map((n) => (
            <Link
              key={n}
              href={`/convocatorias?${pais ? `pais=${encodeURIComponent(pais)}&` : ""}nivel=${n}`}
              className={`px-3 py-1 rounded text-sm ${
                nivel === n ? "bg-blue-600 text-white" : "bg-gray-100"
              }`}
            >
              {n}
            </Link>
          ))}
        </div>
      </div>

      {convocatorias.length === 0 ? (
        <p className="text-gray-500">No hay convocatorias con esos filtros.</p>
      ) : (
        <div className="grid gap-4">
          {convocatorias.map((c) => (
            <Link
              key={c.id}
              href={`/convocatorias/${c.id}`}
              className="block border rounded-lg p-4 hover:shadow-md transition"
            >
              <h2 className="font-semibold text-lg">{c.universidad.nombre}</h2>
              <p className="text-sm text-gray-600">
                {c.universidad.pais.nombre} · {c.nivel} · {c.semestre}
              </p>
              <p className="text-sm text-gray-500 mt-1">
                Ciclo mínimo: {c.cicloMinimo}º · Vacantes: {c.vacantes}
              </p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
