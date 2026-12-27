"use client";

import { useState } from "react";
import { salesSignalUrl } from "@/lib/sales-signal";

const ULTIMO_DIA = 5;
const DIA_ALERTA = 2;

function Balao({ de, hora, children }: { de: "cliente" | "vendedor"; hora: string; children: string }) {
  return (
    <p className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-[15px] leading-snug text-navy ${de === "cliente" ? "self-start rounded-tl-sm bg-white" : "self-end rounded-tr-sm bg-[#d8f3cf]"}`}>
      <span className="sr-only">{de === "cliente" ? "Cliente: " : "Vendedor: "}</span>
      {children}
      <span className="ml-2 text-xs text-navy/60">{hora}</span>
    </p>
  );
}

export function SalesSignal() {
  const [dia, setDia] = useState(0);
  const alerta = dia >= DIA_ALERTA;
  const perdeu = dia === ULTIMO_DIA;

  return (
    <section id="sales-signal" className="scroll-mt-20 bg-offwhite py-16 text-navy md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <p className="mb-4 text-sm font-bold text-[#b83e09]">Sales Signal, o sistema da Salesorbius</p>
          <h2 className="max-w-[17ch] text-balance text-[clamp(1.9rem,4vw,2.9rem)] font-bold leading-[1.08] tracking-tight">
            O cliente ficou sem resposta, e você fica sabendo
          </h2>
          <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-navy/75">
            O Sales Signal lê as conversas da sua equipe no WhatsApp Business e avisa qual cliente está esperando, qual orçamento parou e com qual vendedor. A equipe continua no WhatsApp e ninguém preenche nada.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={salesSignalUrl("home")} target="_blank" rel="noopener"
              className="inline-flex min-h-12 items-center rounded-full bg-navy px-7 font-bold text-white transition-colors hover:bg-navy-light focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy">
              Conhecer o Sales Signal
            </a>
            <a href={salesSignalUrl("home_demo", "/demo/industria")} target="_blank" rel="noopener"
              className="inline-flex min-h-12 items-center rounded-full border-2 border-navy/25 px-7 font-bold transition-colors hover:border-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy">
              Ver numa metalúrgica
            </a>
          </div>
        </div>

        <div className="overflow-hidden rounded-3xl bg-navy p-4 text-white sm:p-6">
          <div className="flex min-h-[350px] flex-col sm:min-h-[300px] gap-2.5 rounded-2xl bg-[#e9e2d8] p-4">
            <Balao de="cliente" hora="09:12">Bom dia! Recebi o orçamento das flanges. Dá para entregar antes do dia 20?</Balao>
            <Balao de="vendedor" hora="09:40">Bom dia! Vou ver com a produção e te falo.</Balao>
            {dia > 0 && (
              <p className="my-auto self-center rounded-full bg-navy/10 px-4 py-1.5 text-center text-sm font-medium text-navy/80">
                {dia === 1 ? "1 dia sem resposta" : `${dia} dias sem resposta`}
              </p>
            )}
            {perdeu && <Balao de="cliente" hora="16:05">Oi! Fechamos com outro fornecedor. Obrigado.</Balao>}
          </div>

          <label htmlFor="ss-dia" className="mt-6 flex items-baseline justify-between gap-4 font-bold">
            Arraste para passar os dias
            <span className="text-sm font-medium text-white/75">{dia === 0 ? "Hoje" : `Dia ${dia}`}</span>
          </label>
          <input id="ss-dia" type="range" min={0} max={ULTIMO_DIA} step={1} value={dia} onChange={(e) => setDia(Number(e.target.value))}
            aria-valuetext={dia === 0 ? "Hoje" : `${dia} dias depois`} className="mt-2 h-11 w-full cursor-pointer accent-[#E05718]" />

          <div aria-live="polite" className={`mt-3 min-h-[196px] sm:min-h-[152px] rounded-2xl border-2 p-5 transition-colors duration-300 motion-reduce:transition-none ${alerta ? "border-[#E05718] bg-white text-navy" : "border-dashed border-white/25"}`}>
            {alerta ? (
              <>
                <p className="text-sm font-bold text-[#b83e09]">Alerta do Sales Signal</p>
                <p className="mt-1 text-lg font-bold leading-snug">Cliente sem resposta há {dia} dias</p>
                <p className="mt-1 text-navy/75">Flanges, R$ 38 mil. Vendedor: Marcos.</p>
                <p className="mt-2 text-sm font-medium text-navy/75">
                  {perdeu ? `O aviso chegou no dia ${DIA_ALERTA}. Dava tempo de ligar.` : "Ainda dá tempo de ligar."}
                </p>
              </>
            ) : (
              <p className="leading-relaxed text-white/80">
                {dia === 0 ? "Nenhum alerta. O vendedor respondeu e ficou de confirmar o prazo." : "Nenhum alerta ainda. O cliente continua esperando a data."}
              </p>
            )}
          </div>
          <p className="mt-4 text-sm text-white/65">Conversa inventada, com valores ilustrativos.</p>
        </div>
      </div>
    </section>
  );
}
