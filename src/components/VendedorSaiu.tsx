"use client";

import { useState } from "react";

const BAGAGEM = [
  "Contatos dos clientes",
  "Histórico das conversas",
  "Propostas em aberto",
  "Próximos retornos",
  "Quem decide a compra",
  "Preço combinado",
];

export function VendedorSaiu() {
  const [processo, setProcesso] = useState(false);
  const [saiu, setSaiu] = useState(false);
  const levou = saiu && !processo;

  return (
    <section className="overflow-hidden bg-navy py-16 text-white md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <h2 className="max-w-[18ch] text-balance text-[clamp(1.9rem,4vw,2.9rem)] font-bold leading-[1.08] tracking-tight">
            E se o seu melhor vendedor sair amanhã?
          </h2>
          <div className="flex rounded-full bg-black/30 p-1" role="group" aria-label="Cenário do vendedor">
            {[false, true].map((p) => (
              <button key={String(p)} type="button" aria-pressed={processo === p} onClick={() => { setProcesso(p); setSaiu(false); }}
                className={`min-h-11 cursor-pointer rounded-full px-5 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffad83] ${processo === p ? "bg-white text-navy" : "text-white/75 hover:text-white"}`}>
                {p ? "Com processo" : "Sem processo"}
              </button>
            ))}
          </div>
        </div>

        <div className="grid items-center gap-8 md:grid-cols-[1fr_220px]">
          <ul className="grid grid-cols-2 gap-3 lg:grid-cols-3">
            {BAGAGEM.map((nome, i) => (
              <li key={nome} className="relative min-h-24 rounded-xl border-2 border-dashed border-white/20">
                <span className="absolute inset-0 flex items-center px-4 text-sm text-white/60" aria-hidden={!levou}>
                  {levou ? "Foi junto" : ""}
                </span>
                <span aria-hidden={levou} style={{ transitionDelay: levou ? `${250 + i * 90}ms` : "0ms" }}
                  className={`relative flex h-full min-h-24 items-end rounded-xl bg-white p-4 font-bold leading-tight text-navy transition duration-700 ease-in motion-reduce:transition-none ${levou ? "translate-x-[60vw] rotate-12 opacity-0" : ""}`}>
                  {nome}
                </span>
              </li>
            ))}
          </ul>
          <div className="order-first text-center md:order-none">
            <svg viewBox="0 0 200 190" aria-hidden="true"
              className={`mx-auto h-32 transition md:h-44 duration-1000 ease-in motion-reduce:transition-none ${saiu ? "translate-x-[70vw] opacity-0" : ""}`}>
              <path d="M22 190c0-52 32-78 78-78s78 26 78 78z" fill="#3f5476" />
              <path d="M82 112h36l-18 34z" fill="#fff" /><path d="M95 120h10l5 44-10 12-10-12z" fill="#E05718" />
              <circle cx="100" cy="66" r="38" fill="#d9a07c" />
              <path d="M58 58a42 42 0 0 1 84 0z" fill="#E05718" /><path d="M94 14h12v44H94z" fill="#c9480d" />
              <rect x="50" y="54" width="100" height="9" rx="4.5" fill="#c9480d" />
            </svg>
            <button type="button" onClick={() => setSaiu(!saiu)}
              className="mt-4 min-h-12 w-full cursor-pointer rounded-full bg-[#c9480d] px-6 font-bold transition-colors hover:bg-[#b03d08] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffad83]">
              {saiu ? "Voltar no tempo" : "Ele pediu demissão"}
            </button>
          </div>
        </div>

        <p aria-live="polite" className="mt-9 min-h-[4.5em] max-w-[56ch] text-lg leading-relaxed text-white/85 md:min-h-[3em]">
          {!saiu
            ? "Tudo isso existe hoje na sua empresa. A pergunta é onde fica guardado. Clique no botão e veja."
            : processo
              ? "Ele saiu, e a informação ficou. CRM preenchido, cadências ativas, leads não somem. O processo é da fábrica, não do vendedor."
              : "Relacionamentos, contatos e pipeline foram junto. O faturamento sente no trimestre seguinte."}
        </p>
      </div>
    </section>
  );
}
