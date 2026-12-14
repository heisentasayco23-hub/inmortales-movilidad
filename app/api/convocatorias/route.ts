import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET() {
  const convocatorias = await prisma.convocatoria.findMany({
    where: { estado: "publicada" },
    include: {
      universidad: {
        include: {
          pais: true,
          homologaciones: true,
        },
      },
    },
    orderBy: { fechaInicio: "asc" },
  });

  // Mapeamos para exponer la homologación principal (primer registro)
  const resultado = convocatorias.map((c) => ({
    id: c.id,
    nivel: c.nivel,
    cicloMinimo: c.cicloMinimo,
    universidad: {
      nombre: c.universidad.nombre,
      pais: c.universidad.pais,
    },
    homologacion: c.universidad.homologaciones[0]?.porcentaje ?? 0,
  }));

  return NextResponse.json(resultado);
}
