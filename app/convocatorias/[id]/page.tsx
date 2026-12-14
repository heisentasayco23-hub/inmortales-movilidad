export const instant = false;

import { prisma } from "@/lib/db";
import { notFound } from "next/navigation";
import Link from "next/link";
import CalculadoraForm from "@/components/CalculadoraForm";

export default async function ConvocatoriaDetallePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const convocatoria = await prisma.convocatoria.findUnique({
    where: { id },
    include: {
      universidad: { include: { pais: true } },
    },
  });

  if (!convocatoria) notFound();

  const costo = await prisma.costoReferencia.findFirst({
    where: { paisId: convocatoria.universidad.paisId },
  });

  return (
    <div className="max-w-3xl mx-auto p-6">
      <Link href="/convocatorias" className="text-blue-600 text-sm">
        ← Volver al listado
      </Link>

      <h1 className="text-2xl font-bold mt-4">
        {convocatoria.universidad.nombre}
      </h1>
      <p className="text-gray-600">
        {convocatoria.universidad.pais.nombre} · {convocatoria.nivel} ·{" "}
        {convocatoria.semestre}
      </p>

      <div className="mt-6 grid gap-4">
        <div className="border rounded p-4">
          <h2 className="font-semibold mb-2">Requisitos</h2>
          <p>Ciclo mínimo: {convocatoria.cicloMinimo}º</p>
          <p>Vacantes: {convocatoria.vacantes}</p>
          <p>
            Fechas:{" "}
            {new Date(convocatoria.fechaInicio).toLocaleDateString("es-PE")} —{" "}
            {new Date(convocatoria.fechaFin).toLocaleDateString("es-PE")}
          </p>
        </div>

        {costo && (
          <div className="border rounded p-4">
            <h2 className="font-semibold mb-2">Costos referenciales</h2>
            <p>Pasaje: ${costo.pasajeMin} - ${costo.pasajeMax}</p>
            <p>Alojamiento/mes: ${costo.alojamientoMes}</p>
            <p>Alimentación/mes: ${costo.alimentacionMes}</p>
            <p>Visa: ${costo.visa} · Seguro: ${costo.seguro}</p>
          </div>
        )}

        {costo && <CalculadoraForm paisId={convocatoria.universidad.paisId} />}

        <Link
          href={`/postular?convocatoriaId=${convocatoria.id}`}
          className="bg-blue-600 text-white text-center py-2 rounded hover:bg-blue-700"
        >
          Postular a esta convocatoria
        </Link>
      </div>
    </div>
  );
}
