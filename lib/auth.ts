import { createHmac, timingSafeEqual } from "node:crypto";

const SECRETO = process.env.AUTH_SECRET ?? "dev-secret";

export function firmar(rol: string) {
  const payload = Buffer.from(
    JSON.stringify({ rol, exp: Date.now() + 8 * 3600_000 })
  ).toString("base64url");
  return `${payload}.${createHmac("sha256", SECRETO).update(payload).digest("base64url")}`;
}

export function verificar(token?: string) {
  if (!token) return null;
  const [payload, firma] = token.split(".");
  if (!payload || !firma) return null;
  const esperada = createHmac("sha256", SECRETO).update(payload).digest("base64url");
  if (firma.length !== esperada.length) return null;
  if (!timingSafeEqual(Buffer.from(firma), Buffer.from(esperada))) return null;
  try {
    const datos = JSON.parse(Buffer.from(payload, "base64url").toString());
    return datos;
  } catch {
    return null;
  }
}
