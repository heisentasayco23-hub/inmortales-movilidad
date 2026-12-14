"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function BotonLogout() {
  const router = useRouter();
  const [saliendo, setSaliendo] = useState(false);

  async function handleLogout() {
    setSaliendo(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.push("/");
      router.refresh();
    } finally {
      setSaliendo(false);
    }
  }

  return (
    <button
      onClick={handleLogout}
      disabled={saliendo}
      className="text-xs bg-white/10 hover:bg-white/20 text-white px-2.5 py-1 rounded border border-white/30 transition-colors disabled:opacity-50"
      aria-label="Cerrar sesión"
    >
      {saliendo ? "..." : "Salir"}
    </button>
  );
}
