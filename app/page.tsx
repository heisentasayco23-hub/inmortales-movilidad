export const instant = false;

import Link from "next/link";
import { prisma } from "@/lib/db";

export default async function HomePage() {
  const total = await prisma.convocatoria.count({
    where: { estado: "publicada" },
  });

  return (
    <div className="max-w-3xl mx-auto p-6 text-center">
      <h1 className="text-3xl font-bold mt-20">
        Sistema de Movilidad Académica
      </h1>
      <p className="text-gray-600 mt-4">
        Encuentra convocatorias internacionales, calcula costos y postula.
      </p>
      <p className="text-sm text-gray-500 mt-2">
        {total} convocatorias publicadas
      </p>
      <div className="mt-8 flex gap-4 justify-center">
        <Link
          href="/convocatorias"
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
        >
          Ver convocatorias
        </Link>
      </div>
    </div>
  );
}
