import { z } from "zod";

export const postulacionSchema = z.object({
  nombre: z.string().min(3, "El nombre debe tener al menos 3 caracteres."),
  correo: z.string().email("Ingresa un correo válido."),
  ciclo: z.coerce
    .number()
    .int()
    .min(1, "El ciclo debe estar entre 1 y 10.")
    .max(10, "El ciclo debe estar entre 1 y 10."),
  convocatoriaId: z.string().min(1, "Selecciona una convocatoria."),
});

export type PostulacionInput = z.infer<typeof postulacionSchema>;
