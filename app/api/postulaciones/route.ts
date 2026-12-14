import { NextResponse } from "next/server";
import { postulacionSchema } from "@/lib/schemas/postulacion";
import { prisma } from "@/lib/db";
import { evaluarElegibilidad } from "@/lib/domain/elegibilidad";

export async function POST(req: Request) {
  const cuerpo = await req.json().catch(() => null);

  if (!cuerpo) {
    return NextResponse.json(
      { errores: [{ campo: "general", mensaje: "Cuerpo inválido." }] },
      { status: 400 }
    );
  }

  const parsed = postulacionSchema.safeParse(cuerpo);
  if (!parsed.success) {
    return NextResponse.json(
      {
        errores: parsed.error.issues.map((i) => ({
          campo: i.path.join("."),
          mensaje: i.message,
        })),
      },
      { status: 422 }
    );
  }

  const conv = await prisma.convocatoria.findUnique({
    where: { id: parsed.data.convocatoriaId },
  });
  if (!conv) {
    return NextResponse.json(
      {
        errores: [
          { campo: "convocatoriaId", mensaje: "La convocatoria no existe." },
        ],
      },
      { status: 404 }
    );
  }

  const hom = await prisma.homologacion.findFirst({
    where: { universidadId: conv.universidadId },
  });

  const resultado = evaluarElegibilidad({
    ciclo: parsed.data.ciclo,
    cicloMinimo: conv.cicloMinimo,
    homologacion: hom?.porcentaje ?? 0,
  });

  if (!resultado.permite) {
    return NextResponse.json(
      {
        errores: resultado.bloqueos.map((b) => ({
          campo: b.compuerta,
          mensaje: b.mensaje,
        })),
      },
      { status: 422 }
    );
  }

  const creada = await prisma.postulacion.create({
    data: {
      nombre: parsed.data.nombre,
      correo: parsed.data.correo,
      ciclo: parsed.data.ciclo,
      convocatoriaId: parsed.data.convocatoriaId,
      estado: "enviada",
    },
  });

  return NextResponse.json({ id: creada.id }, { status: 201 });
}
