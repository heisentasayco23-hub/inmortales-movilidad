export function Semaforo({ permite, bloqueos }: { permite: boolean; bloqueos: { mensaje: string }[] }) {
  return (
    <div className={`p-4 rounded-lg border ${permite ? "bg-green-50 border-green-200" : "bg-red-50 border-red-200"}`}>
      <div className="flex items-center gap-2 font-semibold">
        <span className={`w-3 h-3 rounded-full ${permite ? "bg-green-500" : "bg-red-500"}`} />
        <span>{permite ? "Elegible para postular" : "No elegible"}</span>
      </div>
      {!permite && (
        <ul className="mt-2 text-sm text-red-700 list-disc pl-5">
          {bloqueos.map((b, i) => (
            <li key={i}>{b.mensaje}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
