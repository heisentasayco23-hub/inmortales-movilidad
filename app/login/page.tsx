"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const [correo, setCorreo] = useState("");
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setCargando(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ correo }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error ?? "Error al iniciar sesión.");
        return;
      }

      if (data.rol === "administrador") {
        router.push("/admin");
      } else {
        router.push("/convocatorias");
      }
      router.refresh();
    } catch {
      setError("Error de conexión.");
    } finally {
      setCargando(false);
    }
  }

  return (
    <div className="max-w-md mx-auto p-6 mt-10">
      <div className="card p-6 shadow-sm border-t-4 border-t-[#0F3D91]">
        <h1 className="text-2xl font-bold mb-1 text-[#0F3D91]">
          Iniciar sesión
        </h1>
        <p className="text-sm text-[#64748B] mb-6">
          Ingresa tu correo institucional para acceder al sistema.
        </p>

        <form onSubmit={handleSubmit} className="grid gap-4">
          <div>
            <label htmlFor="correo" className="block text-sm font-medium mb-1">
              Correo institucional
            </label>
            <input
              id="correo"
              type="email"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              placeholder="estudiante@uai.edu.pe"
              className="w-full border border-[#E2E8F0] rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#0F3D91]"
              required
            />
          </div>

          {error && (
            <p role="alert" className="text-[#C8102E] text-sm font-medium">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={cargando}
            className="btn-primario w-full disabled:opacity-50"
          >
            {cargando ? "Ingresando..." : "Ingresar"}
          </button>
        </form>

        <div className="mt-6 p-4 bg-[#EEF3FA] border border-[#B2B2B2]/40 rounded text-sm">
          <p className="font-semibold mb-2 text-[#0F3D91]">
            Cuentas de prueba:
          </p>
          <ul className="space-y-1 text-[#1E293B]">
            <li>
              <strong>Estudiante:</strong> estudiante@uai.edu.pe
            </li>
            <li>
              <strong>Administrador:</strong> admin@uai.edu.pe
            </li>
          </ul>
        </div>

        <Link
          href="/"
          className="block text-center text-sm text-[#64748B] mt-6 hover:text-[#0F3D91] hover:underline"
        >
          ← Volver al inicio
        </Link>
      </div>
    </div>
  );
}
