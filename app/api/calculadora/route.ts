import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { calcularCostosTotales } from "@/lib/domain/calculadora";
import { z } from "zod";

const calculadoraSchema = z.object({
  paisId: z.string().min(1),
  meses: z.coerce.number().int().min(1).max(24),
});

export async function POST(req: Request) {
  const cuerpo = await req.json().catch(() => null);
  if (!cuerpo) {
    return NextResponse.json({ error: "Cuerpo inválido" }, { status: 400 });
  }

  const parsed = calculadoraSchema.safeParse(cuerpo);
  if (!parsed.success) {
    return NextResponse.json({ error: "Datos inválidos" }, { status: 422 });
  }

  const costo = await prisma.costoReferencia.findFirst({
    where: { paisId: parsed.data.paisId },
  });

  if (!costo) {
    return NextResponse.json({ error: "País sin costos registrados" }, { status: 404 });
  }

  const resultado = calcularCostosTotales({
    pasajeMin: costo.pasajeMin,
    pasajeMax: costo.pasajeMax,
    alojamientoMes: costo.alojamientoMes,
    alimentacionMes: costo.alimentacionMes,
    visa: costo.visa,
    seguro: costo.seguro,
    meses: parsed.data.meses,
  });

  return NextResponse.json(resultado);
}
