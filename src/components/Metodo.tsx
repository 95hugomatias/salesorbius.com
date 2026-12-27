"use client";

import { AnimatedSection, StaggerContainer, StaggerItem } from "./AnimatedSection";

const etapas = [
  {
    numero: "01",
    prazo: "Semanas 1 e 2",
    titulo: "Descobrir quem compra melhor de você",
    descricao:
      "Antes de procurar cliente novo, olho os que você já tem: quem compra com facilidade, quem paga bem e quem dá trabalho. Daí sai a lista de empresas para procurar primeiro.",
  },
  {
    numero: "02",
    prazo: "Semanas 3 a 6",
    titulo: "Montar o processo e treinar o time",
    descricao:
      "Configuro o CRM do jeito que a sua indústria vende e deixo escrito o que fazer em cada fase, do pedido de cotação ao retorno. Depois treino o time, que começa a procurar as empresas da lista por email, WhatsApp e LinkedIn.",
  },
  {
    numero: "03",
    prazo: "Semanas 7 a 12",
    titulo: "Corrigir onde a venda trava",
    descricao:
      "Com o time usando o processo, vejo em que ponto os orçamentos param e o que atrasa o pedido. Ajusto as mensagens e os prazos de retorno, e treino o time de novo no que ainda estiver difícil.",
  },
];

export function Metodo() {
  return (
    <section className="bg-white py-20 md:py-[140px]" id="metodo">
      <div className="mx-auto max-w-6xl px-6">

        {/* Header */}
        <AnimatedSection>
          <div className="text-center mb-16 max-w-[720px] mx-auto">
            <div className="inline-flex items-center gap-2 border border-navy/12 rounded-full px-4 py-1.5 mb-6">
              <span className="text-[#E05718] text-xs font-bold tracking-widest uppercase">
                Como funciona
              </span>
            </div>
            <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] font-bold leading-[1.2] text-navy">
              Método{" "}
              <em className="italic font-bold">Salesorbius</em>
            </h2>
            <p className="text-navy/50 text-base font-medium mt-4 max-w-[480px] mx-auto">
              São três etapas em 90 dias.
            </p>
          </div>
        </AnimatedSection>

        {/* Steps */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">

          {/* Connecting line — desktop only */}
          <div className="hidden md:block absolute top-[52px] left-[calc(16.66%+24px)] right-[calc(16.66%+24px)] h-px bg-navy/8 z-0" />

          {etapas.map((etapa) => (
            <StaggerItem key={etapa.numero}>
              <div className="relative z-10 h-full flex flex-col">

                {/* Step number bubble */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-11 h-11 rounded-full border-2 border-navy/12 bg-white flex items-center justify-center flex-shrink-0">
                    <span className="text-[#E05718] text-xs font-bold tracking-wider">
                      {etapa.numero}
                    </span>
                  </div>
                  <span className="text-navy/30 text-xs font-semibold uppercase tracking-widest">
                    {etapa.prazo}
                  </span>
                </div>

                {/* Card */}
                <div className="border border-navy/8 rounded-2xl p-7 hover:border-navy/20 hover:shadow-sm transition-all duration-500 flex flex-col flex-1">
                  <h3 className="text-navy font-bold text-lg leading-snug mb-4">
                    {etapa.titulo}
                  </h3>
                  <p className="text-navy/60 text-sm leading-relaxed font-medium flex-1">
                    {etapa.descricao}
                  </p>
                </div>

              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

      </div>
    </section>
  );
}
