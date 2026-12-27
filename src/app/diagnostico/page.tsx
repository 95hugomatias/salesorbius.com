import type { Metadata } from "next";
import { FormularioDiagnostico } from "@/components/FormularioDiagnostico";
import { LinhaProducao } from "@/components/LinhaProducao";
import Image from "next/image";
import hugo from "@/assets/hugo-matias.jpg";
import { getVariante } from "@/lib/diagnostico";

export const metadata: Metadata = {
  title: "Diagnóstico comercial gratuito para indústrias B2B | Salesorbius",
  description: "Veja onde sua indústria perde vendas: 45 minutos de conversa com Hugo Matias sobre seus orçamentos, o atendimento e o retorno ao cliente. Gratuito.",
  alternates: { canonical: "https://www.salesorbius.com/diagnostico" },
  openGraph: {
    title: "Diagnóstico comercial gratuito para indústrias B2B",
    description: "45 minutos de conversa para achar onde seus orçamentos param e o que arrumar primeiro.",
    url: "https://www.salesorbius.com/diagnostico", type: "website",
  },
  twitter: { card: "summary_large_image", title: "Diagnóstico comercial gratuito | Salesorbius", description: "Entenda onde sua indústria perde vendas." },
};

const resultados = [
  "Em que ponto os orçamentos param: na chegada, na proposta ou no retorno.",
  "O que arrumar primeiro, com a equipe que você tem hoje.",
  "O que dá para mudar já, sem contratar ninguém.",
  "Se vale mexer agora em prospecção, CRM ou treinamento, ou se isso pode esperar.",
];
const etapas = [
  ["Chegada", "De onde vêm os pedidos de cotação e quais dessas empresas têm chance de comprar de você."],
  ["Atendimento", "Quem responde, em quanto tempo e o que pergunta antes de fazer o orçamento."],
  ["Orçamento e retorno", "Quanto tempo a proposta leva para sair, quando o vendedor volta a ligar e onde o cliente some."],
  ["Acompanhamento", "Como você fica sabendo o que está aberto, quanto vale e quem cuida de cada cliente."],
];
const aderencia = [
  "Você vende para outras empresas, por orçamento ou cotação.",
  "Já tem pelo menos uma pessoa cuidando das vendas, mesmo que seja o próprio dono.",
  "Quem decide sobre o comercial participa da conversa.",
  "Você está disposto a mudar a rotina se aparecer algo para arrumar.",
];
const funcionamento = [
  ["Você preenche o formulário", "São três passos curtos. Eu leio as respostas antes de falar com você."],
  ["Eu chamo no WhatsApp", "Em até 24h, para tirar uma ou duas dúvidas e ver se a conversa vai ser útil."],
  ["Marcamos o horário", "Com você e com quem mais decidir sobre as vendas."],
  ["Conversamos", "Em cerca de 45 minutos, vemos onde os orçamentos param e o que eu arrumaria primeiro."],
];
const perguntas = [
  ["O diagnóstico termina com uma proposta?", "Ele termina com o que eu arrumaria primeiro, e isso você leva de qualquer jeito. Se eu achar que posso ajudar na implantação, explico como seria. Você decide se quer continuar a conversa."],
  ["Quanto tempo preciso separar?", "Cerca de 45 minutos. Não precisa preparar apresentação. Se puder, tenha à mão os últimos orçamentos enviados."],
  ["O diagnóstico pode recomendar mudanças na equipe?", "Eu olho primeiro como o trabalho é feito. Às vezes o vendedor é bom e falta combinar quem liga de volta e quando. Se eu achar que falta gente ou que alguém está na função errada, eu digo, e a decisão é sua."],
  ["Meu comercial é pequeno. Ainda faz sentido?", "Faz, se já entram pedidos de cotação e alguém cuida deles, mesmo que seja você. Se eu perceber pelo WhatsApp que ainda é cedo, aviso antes de marcar."],
  ["Já contratamos consultoria antes. O que será analisado aqui?", "Os orçamentos que estão abertos hoje, como eles foram atendidos e quando alguém voltou a falar com o cliente. Também quero saber o que ficou da outra consultoria e o que o time parou de usar."],
];
// Etapa da linha que mais trava em cada tema de anúncio.
const FOCO: Record<string, number> = { indicacao: 0, vendedor: 1, crescimento: 1, metalurgica: 2, crm: 2, feira: 3, orcamentos: 3 };
const largura = "mx-auto max-w-6xl px-6";
const titulo = "text-3xl font-bold leading-tight tracking-tight md:text-4xl";
const botao = "inline-flex min-h-12 items-center justify-center rounded-full bg-[#b83e09] px-7 py-4 text-center text-base font-semibold text-white transition hover:bg-[#923007] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E05718]";

export default async function DiagnosticoPage({ searchParams }: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const variante = getVariante(params.mensagem);
  return (
    <div className="bg-[#faf9f6] text-[#171d29]">
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:p-3">Pular para o conteúdo</a>
      <header className="border-b border-white/10 bg-[#080808] text-white">
        <div className={`${largura} flex min-h-20 items-center justify-between gap-4`}>
          <a href="/" aria-label="Salesorbius — página inicial" className="text-xl font-bold tracking-tight">Salesorbius<span className="text-[#E05718]">.</span></a>
          <a href="#formulario" className="rounded-full border border-white/30 px-4 py-2 text-sm font-medium hover:bg-white/10">Solicitar diagnóstico</a>
        </div>
      </header>
      <main id="conteudo">
        <section className="relative overflow-hidden bg-[#080808] py-16 text-white md:py-24" aria-labelledby="titulo-diagnostico">
          <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-16 h-[480px] w-[480px] rounded-full border border-white/10" />
          <div className={`${largura} relative grid items-center gap-12 lg:grid-cols-[1.7fr_1fr]`}>
            <div>
              <p className="mb-6 text-xs font-semibold uppercase leading-relaxed tracking-[0.15em] text-[#ffad83]">Diagnóstico comercial gratuito para indústrias B2B</p>
              <h1 id="titulo-diagnostico" className="max-w-3xl text-[clamp(2rem,4.4vw,3.7rem)] font-bold leading-[1.1] tracking-tight">{variante.titulo}</h1>
              <p className="mt-7 max-w-2xl text-lg leading-relaxed text-white/80">{variante.subtitulo}</p>
              <a href="#formulario" className={`${botao} mt-9`}>{variante.cta}</a>
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/70">Eu leio suas respostas e chamo você no WhatsApp em até 24h para combinar o horário.</p>
            </div>
            <aside className="rounded-3xl border border-white/15 bg-white/[0.04] p-7 md:p-9" aria-label="O que vamos olhar">
              <p className="mb-6 text-xs font-semibold uppercase tracking-[0.15em] text-white/60">O que vamos olhar</p>
              <h2 className="text-2xl font-semibold leading-tight">{variante.destaque}</h2>
              <p className="mt-4 leading-relaxed text-white/75">{variante.foco}</p>
              <div className="mt-8 border-t border-white/15 pt-6 text-sm text-white/75">Gratuito · Cerca de 45 minutos<br /><span className="mt-2 block">Com Hugo Matias</span></div>
            </aside>
          </div>
        </section>

        <section className="overflow-hidden bg-gradient-to-b from-[#080808] to-[#101a2a] pb-14" aria-label="Simulação de uma linha de cotações">
          <LinhaProducao foco={FOCO[variante.slug]} />
        </section>

        <section className={`${largura} py-16 md:py-24`}>
          <h2 className={`${titulo} max-w-xl`}>O que você leva da conversa</h2>
          <ul className="mt-10 grid gap-4 md:grid-cols-2">
            {resultados.map((texto, i) => <li key={texto} className="flex gap-5 rounded-2xl border border-black/10 bg-white p-6"><span aria-hidden="true" className="font-semibold text-[#b83e09]">0{i + 1}</span><p className="leading-relaxed">{texto}</p></li>)}
          </ul>
        </section>

        <section className="bg-white py-16 md:py-24">
          <div className={largura}>
            <h2 className={`${titulo} max-w-3xl`}>Do pedido de cotação à resposta do cliente</h2>
            <p className="mt-6 max-w-3xl leading-relaxed text-[#505867]">Pegamos orçamentos de verdade da sua indústria e refazemos o caminho deles. São quatro paradas:</p>
            <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
              {etapas.map(([nome, texto], i) => <article key={nome} className="border-t-2 border-[#E05718] pt-6"><p className="text-sm text-[#6b7280]">0{i + 1}</p><h3 className="mt-3 text-xl font-semibold">{nome}</h3><p className="mt-4 leading-relaxed text-[#505867]">{texto}</p></article>)}
            </div>
          </div>
        </section>

        <section className={`${largura} py-16 md:py-24`}>
          <h2 className={`${titulo} max-w-3xl`}>Duas indústrias em que trabalhei</h2>
          <p className="mt-6 max-w-3xl leading-relaxed text-[#505867]">As duas fabricam equipamentos para academia. Nas duas, trabalhei direto com a equipe de vendas.</p>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <article className="rounded-3xl bg-[#171d29] p-8 text-white"><h3 className="text-xl font-semibold">Mundial Fitness</h3><p className="my-6 text-3xl font-bold md:text-4xl">R$ 50 mil → R$ 600 mil<span className="mt-2 block text-sm font-normal text-white/70">Faturamento mensal durante o projeto</span></p><p className="leading-relaxed text-white/80">Faturava cerca de R$ 50 mil por mês e chegou a R$ 600 mil durante o projeto. Organizei o comercial e deixei por escrito como atender cada cliente, para todos seguirem o mesmo caminho.</p></article>
            <article className="rounded-3xl border border-black/10 bg-white p-8"><h3 className="text-xl font-semibold">TNT Fitness</h3><p className="my-6 text-3xl font-bold md:text-4xl">R$ 1,8 milhão<span className="mt-2 block text-sm font-normal text-[#505867]">Faturamento no segundo trimestre do projeto</span></p><p className="leading-relaxed text-[#505867]">Faturava cerca de R$ 200 mil por mês. No segundo trimestre do projeto, somou R$ 1,8 milhão.</p></article>
          </div>
          <p className="mt-6 text-sm leading-relaxed text-[#505867]">São resultados dessas duas empresas, naquele período. Não prometo o mesmo número para a sua.</p>
        </section>

        <section className="border-y border-black/10 bg-white py-16 md:py-24">
          <div className={`${largura} grid gap-12 lg:grid-cols-[1.3fr_1fr]`}>
            <div><h2 className={titulo}>Para quem o diagnóstico serve</h2><ul className="mt-8 space-y-5">{aderencia.map(texto => <li key={texto} className="flex gap-3 leading-relaxed"><span aria-hidden="true" className="font-bold text-[#b83e09]">✓</span><span>{texto}</span></li>)}</ul></div>
            <div className="rounded-3xl bg-[#f4f2ed] p-8"><h2 className="text-2xl font-semibold">Quando ele não vai ajudar</h2><ul className="mt-6 list-disc space-y-5 pl-5 leading-relaxed text-[#505867]"><li>Você procura só anúncio, uma lista de contatos ou alguém para vender no lugar do seu time.</li><li>Ninguém na empresa teria tempo para colocar as mudanças em prática.</li></ul></div>
          </div>
        </section>

        <section className={`${largura} py-16 md:py-24`}>
          <h2 className={titulo}>Como funciona</h2>
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">{funcionamento.map(([nome, texto], i) => <li key={nome}><span aria-hidden="true" className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#171d29] text-white">{i + 1}</span><h3 className="text-xl font-semibold">{nome}</h3><p className="mt-3 leading-relaxed text-[#505867]">{texto}</p></li>)}</ol>
          <a href="#formulario" className={`${botao} mt-10`}>{variante.cta}</a>
        </section>

        <section className="bg-[#171d29] py-16 text-white md:py-20">
          <div className={`${largura} grid gap-8 md:grid-cols-[1fr_1.5fr]`}>
            <div><p className="mb-4 text-sm text-[#ffad83]">Hugo Matias · Salesorbius</p><h2 className={titulo}>Quem conversa com você sou eu</h2><Image src={hugo} alt="Hugo Matias, da Salesorbius" placeholder="blur" sizes="(min-width: 1024px) 360px, 90vw" className="mt-8 h-auto w-full max-w-[360px] rounded-2xl" /></div>
            <div className="space-y-5 text-lg leading-relaxed text-white/80"><p>Meu nome é Hugo Matias. Meus pais sempre trabalharam em indústria: ele como montador, ela como gerente contábil.</p><p>Em 2013, entrei numa indústria de painéis elétricos e comecei a organizar os envios de mala direta numa planilha de acompanhamento. De lá para cá, liguei, vendi, contratei e treinei, em mais de 20 indústrias.</p><p>Sou eu que leio as suas respostas, chamo no WhatsApp e faço o diagnóstico.</p></div>
          </div>
        </section>

        <section className="mx-auto max-w-4xl px-6 py-16 md:py-24">
          <h2 className={titulo}>Dúvidas antes de solicitar</h2>
          <div className="mt-8 divide-y divide-black/15">{perguntas.map(([pergunta, resposta]) => <details key={pergunta} className="group py-6"><summary className="cursor-pointer text-lg font-semibold leading-relaxed marker:text-[#b83e09]">{pergunta}</summary><p className="mt-4 leading-relaxed text-[#505867]">{resposta}</p></details>)}</div>
        </section>

        <section id="formulario" className="scroll-mt-6 border-t border-black/10 bg-white py-16 md:py-24">
          <div className="mx-auto max-w-3xl px-6"><h2 className={titulo}>Solicite o diagnóstico</h2><p className="mb-9 mt-5 leading-relaxed text-[#505867]">São três passos curtos. Leio tudo antes de chamar você no WhatsApp.</p><FormularioDiagnostico key={variante.slug} variante={variante} /></div>
        </section>
      </main>
      <footer className="border-t border-black/10 px-6 py-8 text-center text-sm text-[#505867]">Salesorbius · Processo comercial para indústrias B2B<br /><a className="mt-2 inline-block underline underline-offset-4" href="mailto:contato@salesorbius.com">contato@salesorbius.com</a></footer>
    </div>
  );
}
