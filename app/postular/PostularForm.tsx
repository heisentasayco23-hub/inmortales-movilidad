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

const APOYOS = [
  "Ninguna",
  "Accesibilidad física / motora",
  "Baja visión o ceguera",
  "Baja audición o sordera",
  "Apoyo de lectura / intérprete de señas",
  "Tiempo adicional en evaluaciones",
  "Adaptación de materiales",
];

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
  const [apoyo, setApoyo] = useState("Ninguna");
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
        body: JSON.stringify({ ...parsed.data, apoyo }),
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
      <h1 className="text-2xl font-bold mb-1 text-[#0F3D91]">
        Nueva postulación 2027
      </h1>
      <p className="text-xs text-[#64748B] mb-6">
        Formulario de 7 campos · Sin contraseña · Datos protegidos por Ley 29733
      </p>

      {mensaje && (
        <div className="bg-green-100 text-green-800 p-3 rounded mb-4 border border-green-300">
          {mensaje}
        </div>
      )}

      <form onSubmit={handleSubmit} className="grid gap-4">
        <div>
          <label htmlFor="nombre" className="block text-sm font-medium mb-1">
            Nombre completo
          </label>
          <input
            id="nombre"
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            className="w-full border border-[#E2E8F0] rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#0F3D91]"
          />
          {errores.nombre && (
            <p className="text-[#C8102E] text-sm mt-1">{errores.nombre}</p>
          )}
        </div>

        <div>
          <label htmlFor="correo" className="block text-sm font-medium mb-1">
            Correo institucional
          </label>
          <input
            id="correo"
            type="email"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            className="w-full border border-[#E2E8F0] rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#0F3D91]"
          />
          {errores.correo && (
            <p className="text-[#C8102E] text-sm mt-1">{errores.correo}</p>
          )}
        </div>

        <div>
          <label htmlFor="ciclo" className="block text-sm font-medium mb-1">
            Ciclo actual (1–10)
          </label>
          <input
            id="ciclo"
            type="number"
            value={ciclo}
            onChange={(e) => setCiclo(e.target.value)}
            className="w-full border border-[#E2E8F0] rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#0F3D91]"
          />
          {errores.ciclo && (
            <p className="text-[#C8102E] text-sm mt-1">{errores.ciclo}</p>
          )}
        </div>

        <div>
          <label htmlFor="convocatoria" className="block text-sm font-medium mb-1">
            Convocatoria 2027
          </label>
          <select
            id="convocatoria"
            value={convocatoriaId}
            onChange={(e) => setConvocatoriaId(e.target.value)}
            className="w-full border border-[#E2E8F0] rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#0F3D91]"
          >
            <option value="">Selecciona una...</option>
            {convocatorias.map((c) => (
              <option key={c.id} value={c.id}>
                {c.universidad.nombre} — {c.universidad.pais.nombre} ({c.nivel})
              </option>
            ))}
          </select>
          {errores.convocatoriaId && (
            <p className="text-[#C8102E] text-sm mt-1">
              {errores.convocatoriaId}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="apoyo" className="block text-sm font-medium mb-1">
            Necesidad de apoyo / accesibilidad (Ley 29973)
          </label>
          <select
            id="apoyo"
            value={apoyo}
            onChange={(e) => setApoyo(e.target.value)}
            className="w-full border border-[#E2E8F0] rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#0F3D91]"
          >
            {APOYOS.map((a) => (
              <option key={a} value={a}>
                {a}
              </option>
            ))}
          </select>
          <p className="text-xs text-[#64748B] mt-1">
            No requiere diagnóstico clínico. El sistema deriva la gestión al área responsable.
          </p>
        </div>

        {resultadoElegibilidad && (
          <Semaforo
            permite={resultadoElegibilidad.permite}
            bloqueos={resultadoElegibilidad.bloqueos}
          />
        )}

        {errores.general && (
          <p className="text-[#C8102E] text-sm">{errores.general}</p>
        )}

        <button
          type="submit"
          disabled={enviando}
          className="btn-primario w-full disabled:opacity-50"
        >
          {enviando ? "Enviando..." : "Enviar postulación"}
        </button>
      </form>
    </div>
  );
}
