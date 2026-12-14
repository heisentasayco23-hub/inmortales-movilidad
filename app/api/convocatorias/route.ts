import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET() {
  const convocatorias = await prisma.convocatoria.findMany({
    where: { estado: "publicada" },
    include: {
      universidad: { include: { pais: true } },
    },
    orderBy: { fechaInicio: "asc" },
  });

  return NextResponse.json(convocatorias);
}
