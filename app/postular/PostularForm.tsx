"use client";

import { useState, useEffect, useMemo } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { postulacionSchema } from "@/lib/schemas/postulacion";
import { evaluarElegibilidad } from "@/lib/domain/elegibilidad";
import { Semaforo } from "@/components/Semaforo";

type Convocatoria = {
  id: string;
  universidad: { nombre: string; pais: { nombre: string } };
  nivel: string;
  cicloMinimo: number;
  homologacion: number;
};

export default function PostularForm() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const convocatoriaIdParam = searchParams.get("convocatoriaId");

  const [convocatorias, setConvocatorias] = useState<Convocatoria[]>([]);
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [ciclo, setCiclo] = useState("");
  const [convocatoriaId, setConvocatoriaId] = useState(
    convocatoriaIdParam ?? ""
  );
  const [errores, setErrores] = useState<Record<string, string>>({});
  const [mensaje, setMensaje] = useState("");
  const [enviando, setEnviando] = useState(false);

  useEffect(() => {
    fetch("/api/convocatorias")
      .then((r) => r.json())
      .then((data) => setConvocatorias(data))
      .catch(() => {});
  }, []);

  const convocatoriaSeleccionada = useMemo(
    () => convocatorias.find((c) => c.id === convocatoriaId),
    [convocatorias, convocatoriaId]
  );

  const resultadoElegibilidad = useMemo(() => {
    if (!convocatoriaSeleccionada || !ciclo) return null;
    const cicloNum = Number(ciclo);
    if (isNaN(cicloNum)) return null;
    return evaluarElegibilidad({
      ciclo: cicloNum,
      cicloMinimo: convocatoriaSeleccionada.cicloMinimo,
      homologacion: convocatoriaSeleccionada.homologacion,
    });
  }, [convocatoriaSeleccionada, ciclo]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrores({});
    setMensaje("");

    const parsed = postulacionSchema.safeParse({
      nombre,
      correo,
      ciclo: Number(ciclo),
      convocatoriaId,
    });

    if (!parsed.success) {
      const nuevosErrores: Record<string, string> = {};
      parsed.error.issues.forEach((i) => {
        nuevosErrores[i.path.join(".")] = i.message;
      });
      setErrores(nuevosErrores);
      return;
    }

    setEnviando(true);
    try {
      const res = await fetch("/api/postulaciones", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const data = await res.json();

      if (!res.ok) {
        const nuevosErrores: Record<string, string> = {};
        (data.errores ?? []).forEach(
          (e: { campo: string; mensaje: string }) => {
            nuevosErrores[e.campo] = e.mensaje;
          }
        );
        setErrores(nuevosErrores);
        return;
      }

      setMensaje("Postulación enviada correctamente.");
      setTimeout(() => router.push("/postulaciones"), 1500);
    } catch {
      setErrores({ general: "Error de conexión. Intenta nuevamente." });
    } finally {
      setEnviando(false);
    }
  }

  return (
    <div className="max-w-lg mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Nueva postulación</h1>

      {mensaje && (
        <div className="bg-green-100 text-green-800 p-3 rounded mb-4">
          {mensaje}
        </div>
      )}

      <form onSubmit={handleSubmit} className="grid gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Nombre</label>
          <input
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            className="w-full border rounded px-3 py-2"
          />
          {errores.nombre && (
            <p className="text-red-600 text-sm mt-1">{errores.nombre}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Correo</label>
          <input
            type="email"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            className="w-full border rounded px-3 py-2"
          />
          {errores.correo && (
            <p className="text-red-600 text-sm mt-1">{errores.correo}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Ciclo</label>
          <input
            type="number"
            value={ciclo}
            onChange={(e) => setCiclo(e.target.value)}
            className="w-full border rounded px-3 py-2"
          />
          {errores.ciclo && (
            <p className="text-red-600 text-sm mt-1">{errores.ciclo}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">
            Convocatoria
          </label>
          <select
            value={convocatoriaId}
            onChange={(e) => setConvocatoriaId(e.target.value)}
            className="w-full border rounded px-3 py-2"
          >
            <option value="">Selecciona una...</option>
            {convocatorias.map((c) => (
              <option key={c.id} value={c.id}>
                {c.universidad.nombre} — {c.universidad.pais.nombre} (
                {c.nivel})
              </option>
            ))}
          </select>
          {errores.convocatoriaId && (
            <p className="text-red-600 text-sm mt-1">
              {errores.convocatoriaId}
            </p>
          )}
        </div>

        {resultadoElegibilidad && (
          <Semaforo
            permite={resultadoElegibilidad.permite}
            bloqueos={resultadoElegibilidad.bloqueos}
          />
        )}

        {errores.general && (
          <p className="text-red-600 text-sm">{errores.general}</p>
        )}

        <button
          type="submit"
          disabled={enviando}
          className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:opacity-50"
        >
          {enviando ? "Enviando..." : "Enviar postulación"}
        </button>
      </form>
    </div>
  );
}
