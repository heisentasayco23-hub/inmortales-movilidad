export const instant = false;

import { prisma } from "@/lib/db";
import Link from "next/link";

export default async function PostulacionesPage() {
  const postulaciones = await prisma.postulacion.findMany({
    include: {
      convocatoria: {
        include: {
          universidad: { include: { pais: true } },
        },
      },
    },
    orderBy: { creadoEn: "desc" },
  });

  return (
    <div className="max-w-5xl mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Postulaciones registradas</h1>
        <Link href="/convocatorias" className="text-blue-600 text-sm">
          ← Ir a convocatorias
        </Link>
      </div>

      {postulaciones.length === 0 ? (
        <p className="text-gray-500">Aún no hay postulaciones registradas.</p>
      ) : (
        <div className="overflow-x-auto border rounded-lg">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b text-sm text-gray-600">
                <th className="p-3">Nombre</th>
                <th className="p-3">Correo</th>
                <th className="p-3">Ciclo</th>
                <th className="p-3">Convocatoria</th>
                <th className="p-3">Estado</th>
                <th className="p-3">Fecha</th>
              </tr>
            </thead>
            <tbody className="divide-y text-sm">
              {postulaciones.map((p) => (
                <tr key={p.id} className="hover:bg-gray-50">
                  <td className="p-3 font-medium">{p.nombre}</td>
                  <td className="p-3 text-gray-600">{p.correo}</td>
                  <td className="p-3">{p.ciclo}º</td>
                  <td className="p-3">
                    {p.convocatoria.universidad.nombre} (
                    {p.convocatoria.universidad.pais.nombre})
                  </td>
                  <td className="p-3">
                    <span className="px-2 py-1 rounded-full text-xs bg-blue-100 text-blue-800">
                      {p.estado}
                    </span>
                  </td>
                  <td className="p-3 text-gray-500">
                    {new Date(p.creadoEn).toLocaleDateString("es-PE")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
