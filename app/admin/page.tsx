export const instant = false;

import { cookies } from "next/headers";
import { verificar } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import Link from "next/link";

export default async function AdminPage() {
  const token = (await cookies()).get("session")?.value;
  const sesion = verificar(token);

  if (!sesion || sesion.rol !== "administrador") {
    redirect("/login");
  }

  const [totalConvocatorias, totalPostulaciones, postulaciones] =
    await Promise.all([
      prisma.convocatoria.count(),
      prisma.postulacion.count(),
      prisma.postulacion.findMany({
        include: {
          convocatoria: {
            include: {
              universidad: { include: { pais: true } },
            },
          },
        },
        orderBy: { creadoEn: "desc" },
      }),
    ]);

  return (
    <div className="max-w-5xl mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-[#0F3D91]">
          Panel de Administración
        </h1>
        <span className="badge-destacado">Vista Administrador</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
        <div className="card p-5 border-l-4 border-l-[#0F3D91]">
          <p className="text-sm text-[#64748B]">Convocatorias registradas</p>
          <p className="text-3xl font-bold text-[#0F3D91] mt-1">
            {totalConvocatorias}
          </p>
        </div>
        <div className="card p-5 border-l-4 border-l-[#C8102E]">
          <p className="text-sm text-[#64748B]">Postulaciones recibidas</p>
          <p className="text-3xl font-bold text-[#0F3D91] mt-1">
            {totalPostulaciones}
          </p>
        </div>
      </div>

      <h2 className="font-semibold text-lg mb-3 text-[#0F3D91]">
        Últimas postulaciones
      </h2>

      {postulaciones.length === 0 ? (
        <div className="card p-6 text-center text-[#64748B]">
          No hay postulaciones registradas todavía.
        </div>
      ) : (
        <div className="card overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-sm text-[#64748B]">
                <th className="p-3">Nombre</th>
                <th className="p-3">Correo</th>
                <th className="p-3">Ciclo</th>
                <th className="p-3">Convocatoria</th>
                <th className="p-3">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] text-sm">
              {postulaciones.map((p) => (
                <tr key={p.id} className="hover:bg-[#F8FAFC]">
                  <td className="p-3 font-medium">{p.nombre}</td>
                  <td className="p-3 text-[#64748B]">{p.correo}</td>
                  <td className="p-3">{p.ciclo}º</td>
                  <td className="p-3">
                    {p.convocatoria.universidad.nombre} (
                    {p.convocatoria.universidad.pais.nombre})
                  </td>
                  <td className="p-3">
                    <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-[#EEF3FA] text-[#0F3D91]">
                      {p.estado}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Link
        href="/"
        className="inline-block mt-6 text-sm font-medium text-[#0F3D91] hover:underline"
      >
        ← Volver al inicio
      </Link>
    </div>
  );
}
