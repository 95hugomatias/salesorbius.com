import Image from "next/image";
import hugo from "@/assets/hugo-matias.jpg";

const fatos = [
  ["Desde 2013", "vendendo na indústria"],
  ["Mais de 20", "indústrias atendidas"],
  ["45 min", "de diagnóstico, comigo"],
];

export function Sobre() {
  return (
    <section id="sobre" className="scroll-mt-20 bg-navy py-16 text-white md:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-[5fr_7fr] md:gap-16">
        <Image src={hugo} alt="Hugo Matias, da Salesorbius" placeholder="blur" sizes="(min-width: 768px) 440px, 90vw"
          className="h-auto w-full max-w-[360px] self-start rounded-xl md:sticky md:top-32 md:max-w-none" />
        <div>
          <h2 className="mb-6 text-balance text-[clamp(1.9rem,4vw,2.9rem)] font-bold leading-[1.08] tracking-tight">
            Respiro indústria desde que nasci
          </h2>
          <div className="max-w-[60ch] space-y-4 text-lg leading-relaxed text-white/80">
            <p>Meu nome é Hugo Matias. Meus pais sempre trabalharam em indústria: ele como montador, ela como gerente contábil.</p>
            <p>Em 2013, entrei numa indústria de painéis elétricos. Eu via quanto pedido entrava e, mesmo assim, o dono vivia irritado: ele sabia que podia vender mais e não conseguia.</p>
            <p>A empresa vivia de mala direta por email. Comecei a ajudar organizando aqueles envios numa planilha de acompanhamento. Foi meu primeiro processo comercial.</p>
            <p>De lá para cá, liguei, vendi, contratei e treinei, em mais de 20 indústrias. Hoje conduzo a Salesorbius pessoalmente: sou eu que leio suas respostas, falo com você pelo WhatsApp e faço o diagnóstico.</p>
            <p>Tenho 31 anos, sou casado e pai de dois filhos. Moramos em Bobbio, na Itália, para onde viemos atrás de qualidade de vida, segurança e educação para as crianças. Daqui, trabalho com empresas brasileiras.</p>
          </div>
          <dl className="mt-9 grid gap-x-8 gap-y-5 sm:grid-cols-3">
            {fatos.map(([numero, texto]) => (
              <div key={numero} className="flex flex-col-reverse justify-end">
                <dt className="text-sm text-white/75">{texto}</dt>
                <dd className="text-[1.7rem] font-bold leading-tight">{numero}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
