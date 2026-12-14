import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { firmar } from "@/lib/auth";
import { cookies } from "next/headers";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const correo = typeof body?.correo === "string" ? body.correo.trim().toLowerCase() : "";

  if (!correo) {
    return NextResponse.json({ error: "Ingresa un correo válido." }, { status: 400 });
  }

  const usuario = await prisma.usuario.findUnique({
    where: { correo },
  });

  if (!usuario) {
    return NextResponse.json(
      { error: "Correo no registrado. Usa una cuenta de prueba." },
      { status: 401 }
    );
  }

  const token = firmar(usuario.rol);
  (await cookies()).set("session", token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 8 * 3600,
  });

  return NextResponse.json({ rol: usuario.rol, nombre: usuario.nombre });
}
