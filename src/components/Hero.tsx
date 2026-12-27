import { LinhaProducao } from "./LinhaProducao";

export function Hero() {
  return (
    <section className="overflow-hidden bg-gradient-to-b from-[#080808] to-[#101a2a] pb-12 pt-28 text-white md:pt-36">
      <div className="mx-auto mb-7 grid max-w-6xl items-end gap-8 px-6 lg:grid-cols-[1.5fr_1fr]">
        <h1 className="max-w-[17ch] text-balance text-[clamp(2.1rem,5vw,3.75rem)] font-bold leading-[1.06] tracking-tight">
          Sua indústria depende de indicação e de <em className="italic">vendedor-estrela</em> para fechar negócio?
        </h1>
        <div>
          <p className="mb-6 max-w-[42ch] text-base leading-relaxed text-white/75 md:text-lg">
            A gente ajuda indústrias como a sua a vender todo mês com previsibilidade, sem ficar refém de uma
            pessoa ou esperando o telefone tocar.
          </p>
          <a href="#simulador" className="inline-flex min-h-12 items-center rounded-full bg-[#c9480d] px-7 py-3 text-base font-bold text-white transition-colors hover:bg-[#b03d08] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffad83]">
            Calcular quanto está parado
          </a>
        </div>
      </div>
      <LinhaProducao />
    </section>
  );
}
