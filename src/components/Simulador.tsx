"use client";

import { useEffect, useRef, useState } from "react";
import { guardarConta, reais, semResposta, type Conta } from "@/lib/conta";

const VALORES = [1, 2, 3, 5, 8, 12, 18, 25, 35, 50, 75, 100, 150, 200, 300, 400, 600, 1000].map((v) => v * 1000);
const INICIAL: Conta = { enviados: 40, valor: 25000, fechados: 8, negados: 10 };

const curto = (n: number) =>
  n >= 1e6 ? `R$ ${(n / 1e6).toLocaleString("pt-BR", { maximumFractionDigits: 2 })} mi` : reais(n);
const TEXTO_INICIAL = curto(semResposta(INICIAL) * INICIAL.valor);

function Controle({ id, rotulo, texto, ...faixa }: {
  id: string; rotulo: string; texto: string; min: number; max: number; value: number; onChange: (v: number) => void;
}) {
  const { onChange, ...resto } = faixa;
  return (
    <div className="mb-6">
      <label htmlFor={id} className="flex items-baseline justify-between gap-3">
        <span>{rotulo}</span>
        <span className="whitespace-nowrap text-2xl font-bold tabular-nums">{texto}</span>
      </label>
      <input id={id} type="range" {...resto} aria-valuetext={texto} onChange={(e) => onChange(Number(e.target.value))}
        className="m-0 h-11 w-full cursor-pointer accent-orange focus-visible:outline-2 focus-visible:outline-navy" />
    </div>
  );
}

export function Simulador() {
  const [conta, setConta] = useState(INICIAL);
  const [extra, setExtra] = useState(1);
  const totalRef = useRef<HTMLParagraphElement>(null);
  const mostrado = useRef(semResposta(INICIAL) * INICIAL.valor);

  const parados = semResposta(conta);
  const total = parados * conta.valor;
  const ganho = (total * extra) / 10;

  // O número sobe até o novo total; escreve direto no elemento para não redesenhar tudo a cada quadro.
  useEffect(() => {
    let quadro = 0;
    const direto = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const subir = () => {
      const falta = total - mostrado.current;
      const fim = direto || Math.abs(falta) < total * 0.002 + 1;
      mostrado.current = fim ? total : mostrado.current + falta * 0.18;
      if (totalRef.current) totalRef.current.textContent = curto(mostrado.current);
      if (!fim) quadro = requestAnimationFrame(subir);
    };
    subir();
    return () => cancelAnimationFrame(quadro);
  }, [total]);

  function mudar(parte: Partial<Conta>) {
    const nova = { ...conta, ...parte };
    nova.fechados = Math.min(nova.fechados, nova.enviados);
    nova.negados = Math.min(nova.negados, nova.enviados - nova.fechados);
    setConta(nova);
    guardarConta(nova);
  }

  return (
    <section id="simulador" className="scroll-mt-20 bg-white py-16 text-navy md:py-28">
      <div className="mx-auto grid max-w-6xl gap-x-20 gap-y-10 px-6 md:grid-cols-[1fr_1.15fr]">
        <h2 className="max-w-[20ch] text-balance text-[clamp(1.9rem,4vw,2.9rem)] font-bold leading-[1.08] tracking-tight md:col-span-2">
          Quanto dinheiro está parado nos seus orçamentos?
        </h2>
        <div>
          <Controle id="sim-enviados" rotulo="Orçamentos enviados por mês" min={5} max={150} value={conta.enviados} texto={String(conta.enviados)} onChange={(v) => mudar({ enviados: v })} />
          <Controle id="sim-valor" rotulo="Valor médio de cada um" min={0} max={VALORES.length - 1} value={VALORES.indexOf(conta.valor)} texto={reais(conta.valor)} onChange={(v) => mudar({ valor: VALORES[v] })} />
          <Controle id="sim-fechados" rotulo="Quantos viram pedido" min={0} max={conta.enviados} value={conta.fechados} texto={String(conta.fechados)} onChange={(v) => mudar({ fechados: v })} />
          <Controle id="sim-negados" rotulo="Quantos dizem não" min={0} max={conta.enviados - conta.fechados} value={conta.negados} texto={String(conta.negados)} onChange={(v) => mudar({ negados: v })} />
        </div>
        <div>
          <p className="font-medium">Todo mês, ficam sem resposta</p>
          <p ref={totalRef} className="mb-5 mt-1 whitespace-nowrap text-[clamp(2.8rem,7.4vw,5.75rem)] font-bold leading-none tracking-[-0.04em] text-[#c9480d] tabular-nums">{TEXTO_INICIAL}</p>
          <div className="mb-4 flex flex-wrap gap-[5px]" aria-hidden="true">
            {Array.from({ length: conta.enviados }, (_, i) => (
              <span key={i} className={`h-[26px] w-5 rounded-[3px] transition duration-300 motion-reduce:transition-none ${i < conta.fechados ? "bg-navy" : i < conta.fechados + conta.negados ? "bg-[#d4d7dc]" : "translate-y-1 bg-orange"}`} />
            ))}
          </div>
          <p className="flex flex-wrap gap-x-6 gap-y-1 text-[15px]">
            <span><strong className="text-lg">{conta.fechados}</strong> viram pedido</span>
            <span><strong className="text-lg">{conta.negados}</strong> dizem não</span>
            <span><strong className="text-lg">{parados}</strong> sem resposta</span>
          </p>
          <div className="mt-8 border-t-2 border-navy pt-5">
            <p id="sim-extra">E se alguém retomasse esses contatos e, de cada 10, fechassem mais</p>
            <div className="my-3 flex gap-2" role="group" aria-labelledby="sim-extra">
              {[1, 2, 3].map((n) => (
                <button key={n} type="button" aria-pressed={extra === n} onClick={() => setExtra(n)}
                  className={`min-h-11 min-w-13 cursor-pointer rounded-full px-5 font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy ${extra === n ? "bg-navy text-white" : "bg-[#eceef1] hover:bg-[#dfe3e8]"}`}>{n}</button>
              ))}
            </div>
            <p aria-live="polite"><strong>{curto(ganho)}</strong> a mais por mês em pedidos, ou <strong>{curto(ganho * 12)}</strong> em um ano.</p>
            <p className="mt-2 text-sm text-navy/70">É uma conta com os seus números, não uma promessa de resultado.</p>
            <a href="#formulario" onClick={() => guardarConta(conta)}
              className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-[#c9480d] px-7 py-3 text-center font-bold text-white transition-colors hover:bg-[#b03d08] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy">
              Levar minha conta para o diagnóstico
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
