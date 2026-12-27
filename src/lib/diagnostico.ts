export const PAPEIS = ["Sócio ou diretor", "Gestor comercial", "Responsável por vendas", "Outro responsável pela decisão"] as const;
export const EQUIPES = ["1", "2 a 3", "4 a 7", "8 ou mais"] as const;
export const DORES = [
  "Dependemos demais de indicação",
  "Perdemos um vendedor e sentimos no faturamento",
  "Investimos em feira e poucos contatos avançam",
  "Queremos crescer e o comercial não acompanha",
  "Enviamos orçamentos e o cliente não responde",
  "Outro problema",
] as const;

export type Variante = {
  slug: string;
  titulo: string;
  subtitulo: string;
  cta: string;
  destaque: string;
  foco: string;
  setor?: string;
  dor?: string;
};

export const PADRAO: Variante = {
  slug: "geral",
  titulo: "Diagnóstico para encontrar onde sua indústria perde vendas",
  subtitulo: "Em cerca de 45 minutos, sigo com você o caminho dos seus orçamentos, do pedido de cotação até o cliente responder, e digo o que eu arrumaria primeiro.",
  cta: "Solicitar diagnóstico gratuito",
  destaque: "Do primeiro contato ao pedido",
  foco: "Você me conta como a sua indústria vende hoje. Eu pergunto até achar o ponto em que os orçamentos param.",
};

export const VARIANTES: Record<string, Variante> = {
  consultoria: {
    slug: "consultoria",
    titulo: "Consultoria comercial para indústria começa pelo diagnóstico da operação",
    subtitulo: "Antes de propor qualquer trabalho, eu quero ver como a sua indústria atende, orça e retoma o contato com o cliente.",
    cta: "Solicitar diagnóstico comercial",
    destaque: "Conversa com quem já vendeu",
    foco: "Trabalho com vendas na indústria desde 2013. Já liguei, vendi, contratei e treinei equipes, e trago isso para olhar o seu caso.",
  },
  estruturacao: {
    slug: "estruturacao",
    titulo: "Estruture seu comercial industrial a partir dos gargalos reais",
    subtitulo: "Eu olho quem faz o quê, do pedido de cotação ao retorno, antes de sugerir qualquer mudança na rotina do seu time.",
    cta: "Solicitar diagnóstico do processo",
    destaque: "Quem faz o quê",
    foco: "Vemos quem cuida de cada etapa hoje e o que dá para mudar com a equipe que você já tem.",
  },
  crm: {
    slug: "crm",
    titulo: "Seu CRM mostra onde cada orçamento está parado?",
    subtitulo: "Abra o seu CRM comigo. Eu vejo com você o que está registrado, o que falta e quais clientes estão sem data de retorno.",
    cta: "Solicitar diagnóstico do funil",
    destaque: "O que o seu CRM não mostra",
    foco: "Olhamos como os vendedores usam o CRM no dia a dia e por que alguns orçamentos ficam sem próximo passo.",
  },
  metalurgica: {
    slug: "metalurgica",
    titulo: "Onde sua metalúrgica perde vendas depois da cotação?",
    subtitulo: "O pedido de cotação chega, a engenharia calcula, o preço sai. Eu vejo com você o que acontece depois disso.",
    cta: "Solicitar diagnóstico da operação",
    destaque: "Da cotação ao retorno",
    foco: "Vemos como o pedido chega, quanto tempo o orçamento leva para sair e quem volta a falar com o cliente até ele decidir.",
    setor: "Metalurgia",
  },
  indicacao: {
    slug: "indicacao",
    titulo: "Sua indústria depende demais de indicação para vender?",
    subtitulo: "Eu vejo com você de onde vieram os últimos clientes e o que o seu time pode fazer no mês em que a indicação não vem.",
    cta: "Solicitar diagnóstico da captação",
    destaque: "De onde vêm seus clientes",
    foco: "Olhamos quem indicou, quem procurou sozinho e quais empresas parecidas o seu time poderia procurar.",
    dor: DORES[0],
  },
  vendedor: {
    slug: "vendedor",
    titulo: "Quanto do seu comercial depende de um único vendedor?",
    subtitulo: "Eu vejo com você o que sairia pela porta junto com ele: contatos, histórico, orçamentos abertos e preços combinados.",
    cta: "Solicitar diagnóstico comercial",
    destaque: "O que está só com ele",
    foco: "Vemos onde ficam guardados os dados dos clientes e das negociações, e o que precisa passar para a empresa primeiro.",
    dor: DORES[1],
  },
  feira: {
    slug: "feira",
    titulo: "Sua feira gerou contatos. Quantos viraram oportunidades reais?",
    subtitulo: "Eu vejo com você o que aconteceu com os cartões depois da feira: quem ligou, quando ligou e quais contatos ainda dá para retomar.",
    cta: "Solicitar diagnóstico pós-feira",
    destaque: "Os contatos da feira",
    foco: "Seguimos o caminho de cada contato, da conversa no estande até o orçamento, para achar onde o interesse esfriou.",
    dor: DORES[2],
  },
  orcamentos: {
    slug: "orcamentos",
    titulo: "Quantos orçamentos enviados ainda estão esperando resposta?",
    subtitulo: "Eu vejo com você quais orçamentos estão abertos, quando foi a última conversa e quem deveria ligar de novo.",
    cta: "Solicitar diagnóstico de orçamentos",
    destaque: "Os orçamentos sem resposta",
    foco: "Olhamos quando o vendedor volta a falar com o cliente, o que ele combina e onde anota a próxima data.",
    dor: DORES[4],
  },
  crescimento: {
    slug: "crescimento",
    titulo: "Seu processo comercial acompanha o crescimento da indústria?",
    subtitulo: "Entram mais pedidos de cotação e o time continua o mesmo. Eu vejo com você onde a fila está se formando.",
    cta: "Solicitar diagnóstico da operação",
    destaque: "Onde a fila se forma",
    foco: "Vemos quantos orçamentos cada pessoa toca, quanto tempo eles esperam e o que começa a passar em branco.",
    dor: DORES[3],
  },
  diretor: {
    slug: "diretor",
    titulo: "O que sua operação precisa antes de contratar gestão comercial?",
    subtitulo: "Antes de trazer um gerente ou diretor, eu vejo com você o que ele encontraria: quem faz o quê, que números existem e o que falta combinar.",
    cta: "Solicitar diagnóstico de estrutura",
    destaque: "Antes de contratar um gestor",
    foco: "A conversa ajuda a separar o que é trabalho para um gestor do que você resolve com a equipe atual.",
  },
  preco: {
    slug: "preco",
    titulo: "Defina o problema comercial antes de comparar propostas",
    subtitulo: "Comparar preço de consultoria só funciona quando você sabe o que precisa arrumar. Eu ajudo a descobrir isso antes.",
    cta: "Solicitar diagnóstico comercial",
    destaque: "O que você precisa contratar",
    foco: "Vemos o que está travando as suas vendas e o que uma proposta precisa incluir para resolver. Você pode usar isso para comparar com outras.",
  },
};

export function getVariante(value: unknown): Variante {
  if (typeof value !== "string") return PADRAO;
  // Compatibilidade com links antigos da landing page.
  const slug = value === "processo" ? "estruturacao" : value === "conversao" ? "orcamentos" : value;
  return Object.prototype.hasOwnProperty.call(VARIANTES, slug) ? VARIANTES[slug] : PADRAO;
}

export type DadosDiagnostico = {
  nome: string;
  empresa: string;
  telefone: string;
  email: string;
  setor: string;
  papelComercial: string;
  equipeComercial: string;
  desafio: string;
  lgpd: boolean;
};
export type Campo = keyof DadosDiagnostico;
export type Erros = Partial<Record<Campo, string>>;
export const CAMPOS: Campo[] = ["nome", "empresa", "telefone", "email", "setor", "papelComercial", "equipeComercial", "desafio", "lgpd"];

export function normalizar(body: Record<string, unknown>): DadosDiagnostico {
  const str = (key: string) => typeof body[key] === "string" ? (body[key] as string).trim() : "";
  return {
    nome: str("nome"), empresa: str("empresa"), telefone: str("telefone"), email: str("email"),
    setor: str("setor"), papelComercial: str("papelComercial"), equipeComercial: str("equipeComercial"),
    desafio: str("desafio"), lgpd: body.lgpd === true,
  };
}

export function validar(dados: DadosDiagnostico): Erros {
  const erros: Erros = {};
  for (const key of ["nome", "empresa", "setor"] as const) {
    if (!dados[key].trim()) erros[key] = "Preencha este campo.";
    else if (dados[key].length > 160) erros[key] = "Use até 160 caracteres.";
  }
  const digits = dados.telefone.replace(/\D/g, "");
  if (!/^\d{10,11}$/.test(digits) || dados.telefone.length > 24) erros.telefone = "Informe seu WhatsApp com DDD (10 ou 11 números).";
  if (dados.email && (dados.email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(dados.email))) erros.email = "Confira o email ou deixe o campo vazio.";
  if (!(PAPEIS as readonly string[]).includes(dados.papelComercial)) erros.papelComercial = "Selecione seu papel no comercial.";
  if (!(EQUIPES as readonly string[]).includes(dados.equipeComercial)) erros.equipeComercial = "Selecione quantas pessoas vendem na empresa.";
  if (!(DORES as readonly string[]).includes(dados.desafio)) erros.desafio = "Selecione a situação mais parecida com a sua.";
  if (!dados.lgpd) erros.lgpd = "Autorize o contato para enviar sua solicitação.";
  return erros;
}
