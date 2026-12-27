export function PassosFormulario({ passo, total, titulo }: { passo: number; total: number; titulo: string }) {
  return (
    <div>
      <p className="mb-3 flex justify-between gap-4 text-sm font-semibold text-navy" aria-live="polite">
        <span>{titulo}</span>
        <span className="whitespace-nowrap font-medium text-navy/60">Passo {passo + 1} de {total}</span>
      </p>
      <div className="flex gap-2" aria-hidden="true">
        {Array.from({ length: total }, (_, i) => (
          <span key={i} className="h-1.5 flex-1 overflow-hidden rounded-full bg-navy/10">
            <span className={`block h-full origin-left rounded-full bg-orange transition-transform duration-500 motion-reduce:transition-none ${i <= passo ? "scale-x-100" : "scale-x-0"}`} />
          </span>
        ))}
      </div>
    </div>
  );
}
