export function Semaforo({
  permite,
  bloqueos,
}: {
  permite: boolean;
  bloqueos: { mensaje: string }[];
}) {
  return (
    <div
      className={`p-4 rounded-lg border ${
        permite
          ? "bg-green-50 border-green-300"
          : "bg-red-50 border-[#C8102E]"
      }`}
      role="status"
      aria-live="polite"
    >
      <div className="flex items-center gap-2 font-semibold">
        <span
          className={`w-3 h-3 rounded-full ${
            permite ? "bg-green-600" : "bg-[#C8102E]"
          }`}
          aria-hidden="true"
        />
        <span className={permite ? "text-green-900" : "text-[#9E0B23]"}>
          {permite ? "✅ Elegible para postular" : "❌ No elegible"}
        </span>
      </div>
      {!permite && (
        <ul className="mt-2 text-sm text-[#9E0B23] list-disc pl-5">
          {bloqueos.map((b, i) => (
            <li key={i}>{b.mensaje}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
