export type BlogPost = {
  slug: string;
  titleTag: string;
  metaDescription: string;
  h1: string;
  category: string;
  cluster: string;
  isPillar: boolean;
  internalLinks: string[]; // slugs of related articles
  date: string; // ISO date
  updated?: string; // ISO date da última revisão de conteúdo
  published: boolean;
  content: string; // markdown content
  faq?: { question: string; answer: string }[]; // texto puro, também vira FAQPage
};

// ─── CLUSTERS ───────────────────────────────────────────────────────
// 1. Prospecção B2B para Indústrias (P1)
// 2. Funil de Vendas Industrial (P2)
// 3. Marketing Digital para Indústrias (P3)
// 4. CRM e Ferramentas Comerciais (P4)
// 5. Métricas e Gestão Comercial (P5)
// 6. Equipe Comercial Industrial (P6)
// 7. Cases e Decisão (P7)

export const blogPosts: BlogPost[] = [
  // ═══════════════════════════════════════════════════════════════════
  // PILAR 1: Prospecção B2B para Indústrias
  // ═══════════════════════════════════════════════════════════════════
  {
    slug: "prospeccao-b2b-industrias",
    titleTag: "Prospecção B2B para Indústrias: Como Prospectar Clientes",
    metaDescription: "Veja o que é prospecção B2B, como prospectar clientes na indústria, a diferença entre ativa e passiva e um exemplo de cadência de 21 dias com mensagens.",
    h1: "Prospecção B2B para Indústrias: Como Prospectar Clientes",
    category: "Prospecção",
    cluster: "prospeccao",
    isPillar: true,
    internalLinks: ["funil-vendas-industrial", "equipe-comercial-industria", "metricas-gestao-comercial-industria", "crm-ferramentas-industrias", "outbound-industrial", "cold-call-industrias", "email-prospeccao-b2b", "cadencia-prospeccao-b2b", "linkedin-vendas-industria", "prospeccao-ativa-b2b", "icp-industria", "feiras-industriais-funil", "marketing-digital-industrias"],
    date: "2026-03-26",
    updated: "2026-12-27",
    published: true,
    content: `Muita indústria vende por indicação, e vende bem, até o mês em que o telefone para de tocar. Aí ela descobre que não tem uma lista de empresas para procurar, nem sabe quais orçamentos antigos valem um retorno.

Este guia mostra como montar a prospecção B2B de uma indústria do zero: que empresas procurar, por qual canal, o que escrever e quando voltar a falar.

## O que é prospecção B2B?

Prospecção B2B é o trabalho de identificar empresas que podem comprar de você, chegar até quem decide e descobrir se existe uma oportunidade real. B2B vem de "business to business": empresa vendendo para empresa.

Uma indústria B2B é a que vende para outras empresas, e não para o consumidor final. Entram aí o fabricante de embalagens que atende marcas de alimentos, a usinagem que fornece para montadoras e a química que abastece outras fábricas.

Vender nesse mercado leva mais tempo do que no varejo. O pedido é maior e a decisão passa por mais gente: compras, engenharia, produção e diretoria. Isso muda o jeito de prospectar:

- Você procura empresas com um perfil definido, e deixa de fora as que não teriam como comprar.
- Email, telefone, LinkedIn e visita se completam. Quem ignora um pode responder no outro.
- O comprador raramente responde no primeiro contato, então os próximos já precisam estar marcados.
- A conversa começa por um problema da fábrica dele. O seu catálogo vem depois.

A prospecção termina quando a empresa certa aceita conversar. Dali em diante, a oportunidade segue pelas etapas do [funil de vendas industrial](/blog/funil-vendas-industrial).

## Por que a indústria precisa de prospecção ativa?

Quem vive só de indicação não escolhe quando o próximo cliente aparece nem de que tamanho ele é. Com o tempo, poucos clientes passam a responder pela maior parte do faturamento, e a saída de um deles já desequilibra o ano.

Enquanto isso, o concorrente que prospecta conversa com empresas que nunca ouviram falar de você. Na prospecção ativa, você também entra nessa conversa: escolhe as empresas, faz o primeiro contato e volta a falar na data marcada.

## Prospecção ativa x prospecção passiva

Na prospecção ativa, sua empresa escolhe com quem quer falar e faz o primeiro contato. Na passiva, o comprador chega até você por indicação, pelo Google, por um anúncio ou por uma feira.

| | Prospecção ativa | Prospecção passiva |
|---|---|---|
| Quem começa a conversa | Sua equipe | O comprador |
| Canais | Telefone, email, LinkedIn, visita | Indicação, site, Google, anúncios |
| Escolha do cliente | Você define a lista | Você atende quem aparece |
| Momento da compra | Muitas vezes ele ainda não está comprando | Ele costuma já ter a necessidade |
| O que limita o volume | As horas dedicadas da equipe | A procura do mercado e sua visibilidade |

Uma não substitui a outra. O pedido de cotação que chega sozinho precisa de resposta rápida, porque o comprador provavelmente chamou outros fornecedores. A ativa serve para entrar em contas que nunca ouviram falar de você, abrir uma região nova ou reduzir a dependência de poucos clientes.

Se hoje tudo vem de indicação, comece pela ativa: ela depende só da sua equipe. O artigo sobre [prospecção ativa B2B sem indicação](/blog/prospeccao-ativa-b2b) traz um plano de quatro semanas. Para a parte passiva, veja como funciona o [marketing digital para indústrias](/blog/marketing-digital-industrias).

## Como prospectar clientes B2B na indústria

São sete passos: definir o perfil de cliente, montar a lista, escolher os canais, criar a cadência, organizar as ferramentas, escrever as mensagens e medir.

### Passo 1: Defina seu ICP (Perfil de Cliente Ideal)

ICP é a sigla em inglês para perfil de cliente ideal: a descrição das empresas que mais têm motivo para comprar de você. Na indústria, ele costuma responder a estas perguntas:

- **Segmento:** metalurgia, plásticos, alimentos, químico, têxtil?
- **Porte:** quantos funcionários e que faturamento?
- **Localização:** em que região ou polo o frete ainda compensa?
- **Quem decide:** diretor industrial, gerente de compras ou sócio?
- **Problema:** o que faz essa empresa precisar do que você vende?
- **Momento:** ela está ampliando a fábrica, trocando de fornecedor ou lançando uma linha?

Com um perfil bem definido, o vendedor gasta menos tempo com empresa que nunca compraria. Veja um exemplo preenchido em [como definir o ICP na indústria](/blog/icp-industria).

### Passo 2: Monte a lista de empresas

Com o perfil definido, procure as empresas que se encaixam nele. Boas fontes para a indústria:

- **Orçamentos perdidos e clientes inativos:** comece por aqui, porque essas empresas já conhecem você
- **CNAE:** o código de atividade permite filtrar empresas por segmento e cidade em bases de CNPJ
- **Sindicatos e associações do setor:** muitos publicam a relação de associados
- **Lista de expositores de feiras:** costuma ficar no site do evento
- **LinkedIn:** serve para achar o nome e o cargo de quem decide

Para cada empresa, anote pelo menos dois contatos, por exemplo compras e engenharia. Se um não responder, você ainda tem outra porta de entrada. E prefira uma lista curta e conferida: telefone errado e contato que já saiu da empresa consomem o tempo que era para conversar. O roteiro completo está em [como montar uma lista de empresas para prospectar](/blog/lista-empresas-prospeccao).

### Passo 3: Escolha seus canais de prospecção

Você não precisa usar todos ao mesmo tempo. Comece com dois que a sua equipe consiga manter toda semana.

#### Email frio

É o canal que alcança mais empresas com menos horas da equipe. O objetivo do primeiro email é marcar uma conversa, então deixe preço e catálogo para depois.

- Escreva no máximo cinco linhas
- Cite algo específico da empresa, como uma linha nova ou uma ampliação
- Termine com uma pergunta fácil de responder: "Faz sentido conversarmos 15 minutos esta semana?"
- Envie por um domínio separado, para não arriscar o domínio principal

#### LinkedIn

Ajuda a chegar em diretores e gerentes que não respondem email. Vá devagar:

1. Peça a conexão com uma nota curta, sem vender
2. Depois do aceite, conte por que escolheu aquela empresa
3. Só na terceira mensagem fale do que você faz e proponha uma conversa

#### Telefone (cold call)

O telefone continua útil na indústria, principalmente depois de um email sem resposta. Também serve para o primeiro contato com empresas menores, em que o dono costuma estar por perto, e para descobrir logo quem cuida da compra.

Veja o [roteiro de cold call para indústria](/blog/cold-call-industrias), da recepção ao próximo passo.

#### Feiras e eventos

Na feira, o comprador está ali para conhecer fornecedor. O problema aparece na volta: os cartões ficam na gaveta e ninguém liga. Antes do evento, defina quem vai procurar cada contato e em quantos dias.

### Passo 4: Monte sua cadência de prospecção

Cadência é a sequência de contatos que você faz com cada empresa: em que dia, por qual canal e com qual mensagem. Ela evita os dois extremos, que são desistir no primeiro silêncio e ligar todo dia até irritar o comprador. Mais abaixo há um exemplo completo, com dia, canal e mensagem.

### Passo 5: Use as ferramentas certas

Dá para começar com poucas ferramentas:

| Necessidade | Ferramenta | Investimento |
|-------------|-----------|-------------|
| Encontrar empresas e contatos | LinkedIn Sales Navigator | ~R$ 400/mês |
| Encontrar emails | Apollo.io | Grátis (limite) a $49/mês |
| Enviar as mensagens da cadência | Lemlist ou Instantly | $30-60/mês |
| Acompanhar as oportunidades | HubSpot CRM | Grátis |
| Agendar reuniões | Cal.com | Grátis |

Se usar as versões gratuitas onde elas existem, o custo mensal fica no Sales Navigator e na ferramenta de envio. Os preços mudam, então confira no site de cada uma antes de contratar.

### Passo 6: Escreva mensagens que geram resposta

"Somos uma empresa líder em soluções..." poderia ter sido escrito por qualquer fornecedor, e o comprador apaga. Um bom email frio tem cinco partes:

1. **Assunto:** curto, do jeito que você escreveria para um colega
2. **Primeira frase:** algo que você viu sobre a empresa
3. **Problema:** uma frase sobre a dificuldade que você resolve
4. **Prova:** um resultado real em uma empresa parecida
5. **Pergunta final:** simples, para a pessoa responder em uma linha

**Um modelo para preencher:**

> *Assunto: pergunta sobre os fornecedores da [Empresa]*
>
> *Olá [Nome],*
>
> *Vi que a [Empresa] está expandindo a linha de [produto]. Nessa fase, costuma aparecer [problema específico]. Isso acontece aí?*
>
> *Resolvemos isso na [empresa parecida] em [prazo], e o resultado foi [resultado real].*
>
> *Podemos falar 15 minutos esta semana?*

Há outros [modelos de email de prospecção B2B](/blog/email-prospeccao-b2b), separados para compras e engenharia.

### Passo 7: Meça e otimize

Anote estes números toda semana. As metas são um ponto de partida; depois de dois ou três meses, compare com o seu próprio histórico.

| O que medir | Meta para começar |
|---|---|
| Emails abertos | Acima de 50% |
| Emails respondidos | Acima de 5% |
| Respostas que viram reunião | Acima de 30% |
| Reuniões marcadas por semana | 2 a 3 |
| Custo por reunião | Investimento total dividido pelo número de reuniões |

Se pouca gente abre, mexa no assunto. Se abrem e não respondem, reescreva a mensagem. Se respondem e não marcam reunião, reveja o convite do final ou o perfil das empresas da lista.

Depois que a reunião acontece, passe a acompanhar as propostas enviadas, quantas viram pedido e quanto tempo isso leva. Esses números estão no artigo sobre [indicadores comerciais para indústrias](/blog/metricas-gestao-comercial-industria).

## Exemplo de cadência de prospecção B2B

O exemplo abaixo é ilustrativo. Imagine um fabricante de embalagens plásticas que quer vender para indústrias de alimentos e procura o gerente de compras. São 7 contatos em 21 dias.

| Dia | Canal | Mensagem |
|-----|-------|----------|
| 1 | Email | "Vi que vocês lançaram uma linha de molhos em sachê. Quem cuida da compra de embalagem dessa linha?" |
| 2 | LinkedIn | Pedido de conexão: "Trabalho com embalagem para alimentos e acompanho o setor. Gostaria de me conectar." |
| 4 | Email | "Em linha nova, o filme costuma dar problema na selagem quando a máquina ganha velocidade. Isso acontece aí?" |
| 7 | LinkedIn | "Te escrevi sobre a embalagem dos sachês. Esse assunto fica com você ou com a engenharia?" |
| 10 | Email | "Posso mandar uma amostra para vocês testarem na máquina. Faz sentido falarmos 15 minutos na quinta?" |
| 14 | Telefone | "Te mandei um email sobre a embalagem dos sachês. Queria entender como vocês compram hoje e se cabe um segundo fornecedor." |
| 21 | Email | "Não quero insistir fora de hora. Se o tema voltar à pauta, é só responder aqui. Posso te procurar daqui a três meses?" |

Repare que cada contato traz um assunto novo ou uma pergunta diferente. "Conseguiu ver meu email?" não dá motivo para ninguém responder.

Para adaptar à sua indústria:

- Se o comprador do seu setor atende bem o telefone, antecipe a ligação para a primeira semana
- Respondeu? Pare a cadência e siga a conversa por onde a pessoa respondeu
- Terminou sem resposta? Tire da fila e tente de novo em 90 dias, com outro gancho
- Personalize pelo menos o primeiro e o último email

Para copiar as mensagens completas e adaptar por tipo de venda, use o [modelo de cadência de prospecção B2B](/blog/cadencia-prospeccao-b2b).

## Quem deve fazer a prospecção?

Alguém com horário reservado para isso. Quando a prospecção é tarefa de "quando sobrar tempo", o vendedor atende cliente, corre atrás de orçamento e a lista fica parada.

Com um ou dois vendedores, um bloco fixo na agenda já resolve o começo. Com mais volume, dá para separar quem abre a conversa de quem faz a venda técnica. As opções estão no artigo sobre como [estruturar a equipe comercial de uma indústria](/blog/equipe-comercial-industria).

## Erros comuns na prospecção industrial

**Prospectar sem ICP definido.** A lista vira um catálogo de empresas que nunca comprariam, e a equipe conclui que prospecção não funciona.

**Falar só com compras.** Compras negocia preço e prazo, mas quem sente o problema muitas vezes está na produção, na manutenção ou na engenharia. Em item técnico, a especificação pode estar decidida antes de a cotação sair.

**Mandar o catálogo no primeiro contato.** Um PDF de 40 páginas transfere para o comprador o trabalho de descobrir onde você ajuda. Comece por uma aplicação que faça sentido para a fábrica dele.

**Desistir no segundo contato.** Quem está no meio de uma parada de máquina não vai responder naquele dia. Isso não quer dizer que não tenha interesse.

**Parar de prospectar quando a fábrica enche.** O ciclo industrial é longo. A prospecção que você corta hoje faz falta alguns meses depois, quando a carteira de pedidos esvazia.

**Usar o domínio principal para email frio.** Se os envios forem marcados como spam, até o email de orçamento para cliente ativo pode deixar de chegar.

**Não registrar os contatos.** Sem histórico, dois vendedores ligam para a mesma empresa e ninguém retoma a conversa em 90 dias. Um [CRM para indústria](/blog/crm-ferramentas-industrias) resolve isso, desde que a equipe use.

## Como a Salesorbius ajuda

Eu, Hugo Matias, monto esse processo junto com a equipe da indústria: escolho com você o perfil de cliente e a lista de empresas, escrevo as mensagens, defino a cadência e acompanho os números com o time.

No mês em que a indicação falta, sua equipe sabe para quem ligar.

## Próximos passos

Com a prospecção rodando, estes artigos cobrem o que vem depois:

- [Como montar o funil de vendas industrial](/blog/funil-vendas-industrial)
- [Como estruturar a equipe comercial da indústria](/blog/equipe-comercial-industria)
- [Quais indicadores comerciais acompanhar](/blog/metricas-gestao-comercial-industria)
- [Quando vale a pena contratar uma consultoria de vendas](/blog/consultoria-vendas-industria)

<!--faq-->

---

*Quer estruturar a prospecção da sua indústria? [Agende um diagnóstico gratuito](/#formulario) e veja por onde começar.*`,
    faq: [
      {
        question: "O que é prospecção B2B?",
        answer: "É o trabalho de identificar empresas que podem comprar de você, chegar até quem decide e descobrir se existe uma oportunidade real. Na indústria, a decisão costuma envolver compras, engenharia, produção e diretoria.",
      },
      {
        question: "Como prospectar clientes B2B na indústria?",
        answer: "Defina o perfil de cliente ideal, monte uma lista de empresas com esse perfil, escolha os canais, siga uma cadência de contatos, registre tudo em um CRM, escreva mensagens específicas para cada empresa e meça respostas e reuniões agendadas.",
      },
      {
        question: "Qual a diferença entre prospecção ativa e passiva?",
        answer: "Na ativa, sua equipe escolhe a empresa e faz o primeiro contato por telefone, email, LinkedIn ou visita. Na passiva, o comprador chega até você por indicação, site, Google ou anúncio.",
      },
      {
        question: "Quantos contatos fazer antes de desistir de uma empresa?",
        answer: "O exemplo deste artigo usa 7 contatos em 21 dias, alternando email, LinkedIn e telefone. Sem resposta, tire a empresa da fila e tente de novo em 90 dias, com outro assunto.",
      },
      {
        question: "Quem deve fazer a prospecção na indústria?",
        answer: "Alguém com horário reservado para isso. Com um ou dois vendedores, um bloco fixo na agenda resolve o começo. Com mais volume, dá para separar quem abre a conversa de quem faz a venda técnica.",
      },
    ],
  },
  {
    slug: "outbound-industrial",
    titleTag: "Como Montar um Processo de Outbound Industrial do Zero",
    metaDescription: "Passo a passo para criar um processo de outbound para indústrias B2B. Da definição do ICP à cadência de prospecção.",
    h1: "Como Montar um Processo de Outbound Industrial do Zero",
    category: "Prospecção",
    cluster: "prospeccao",
    isPillar: false,
    internalLinks: ["prospeccao-b2b-industrias", "cold-call-industrias", "email-prospeccao-b2b", "crm-ferramentas-industrias"],
    date: "",
    published: false,
    content: "",
  },
  {
    slug: "cold-call-industrias",
    titleTag: "Cold Call B2B: Roteiro para Falar com Compras na Indústria",
    metaDescription: "Roteiro de cold call B2B para indústria: como passar da recepção, o que perguntar ao comprador, respostas para objeções e como marcar o próximo passo.",
    h1: "Cold Call para Indústria: Roteiro para Passar da Recepção e Falar com Compras",
    category: "Prospecção",
    cluster: "prospeccao",
    isPillar: false,
    internalLinks: ["prospeccao-b2b-industrias", "cadencia-prospeccao-b2b", "lista-empresas-prospeccao", "email-prospeccao-b2b"],
    date: "2026-12-23",
    published: true,
    content: `"Pode mandar um email para o compras." Quem já ligou para uma fábrica conhece essa frase. Muitos vendedores agradecem, mandam o email e nunca mais falam com ninguém.

O telefone continua útil na indústria porque a conversa ao vivo mostra em minutos o que uma troca de emails leva semanas para revelar: quem decide, quem fornece hoje e se existe algum problema aberto. O roteiro abaixo vai da recepção até o próximo passo.

## Antes de ligar

Três minutos de pesquisa por empresa bastam. Tenha na frente:

- O que a fábrica produz e onde o seu item entraria
- O nome do comprador ou, pelo menos, o cargo
- Um motivo para ligar para aquela empresa, e não para qualquer outra
- A pergunta principal da ligação
- O próximo passo que você vai propor

O objetivo da primeira ligação não é vender. É descobrir se vale uma segunda conversa e deixá-la marcada.

## Como passar da recepção

Quem atende não está ali para atrapalhar. Está filtrando ligação sem dono. Fale com clareza, diga quem é e peça ajuda.

**Quando você tem o nome:**

> Bom dia, aqui é o [seu nome], da [empresa]. A [nome do comprador] está, por favor?

**Quando você só tem o cargo:**

> Bom dia, aqui é o [seu nome], da [empresa]. Fabricamos embalagem para alimentos e preciso falar com quem compra esse item aí. Quem seria a pessoa?

**Quando perguntam do que se trata:**

> É sobre a embalagem dos sachês. Queria entender como vocês compram hoje e ver se faz sentido uma conversa.

**Quando pedem para mandar email:**

> Mando, sim. Para não cair na caixa errada, qual é o nome de quem recebe? E qual o melhor horário para eu ligar e confirmar com essa pessoa?

Não diga que é retorno de ligação nem finja conhecer o comprador. A mentira aparece na primeira pergunta e fecha a porta.

## Roteiro da conversa com compras

### 1. Abertura

> [Nome], aqui é o [seu nome], da [empresa]. Você não estava esperando minha ligação. Posso explicar em meio minuto por que liguei?

Se a pessoa disser que não pode, pergunte o melhor horário e ligue nele.

### 2. Motivo

> Fabricamos embalagem flexível para indústria de alimentos. Vi que vocês lançaram uma linha em sachê e queria entender como está o fornecimento desse item.

### 3. Perguntas

Escolha duas ou três. Mais do que isso vira interrogatório.

- Hoje vocês trabalham com um fornecedor ou mais de um para esse item?
- O que mais atrapalha: prazo, qualidade ou lote mínimo?
- Quando vocês avaliam um fornecedor novo, por onde começa?
- Quem mais participa dessa decisão?

Depois de perguntar, espere. O silêncio incomoda mais você do que quem está pensando.

### 4. Próximo passo

> Pelo que você contou, o problema é o prazo em lote pequeno. Posso olhar a especificação de um item e voltar com preço e prazo na quinta, às 10h. Fica bom?

Proponha dia e hora. "Vamos nos falando" não é próximo passo.

## Respostas para as objeções mais comuns

| O comprador diz | Você pode responder |
|-----------------|---------------------|
| "Já temos fornecedor." | "Imaginei. Vocês têm um segundo para quando ele atrasa ou está tudo com um só?" |
| "Me manda um email." | "Mando hoje. Para eu não mandar um catálogo inteiro, qual item faz mais sentido?" |
| "Está sem demanda agora." | "Entendi. Em que época do ano vocês costumam rever isso? Posso ligar um pouco antes." |
| "Qual o preço?" | "Depende da medida e do volume. Se você me passar um item que já compra, volto com um número comparável." |
| "Não tenho interesse." | "Tudo bem. Só para eu não insistir à toa: é porque já está bem atendido ou porque vocês não usam esse item?" |

Se depois disso a pessoa mantiver o não, agradeça e encerre. Pediu para não ligar mais, registre e respeite.

## Quando ligar para falar com a área técnica

Em item especificado, o comprador muitas vezes não consegue trocar de fornecedor sozinho. Se ele disser que "quem define é a engenharia", peça o nome e ligue citando a conversa:

> [Nome], falei com a [compradora] sobre a embalagem dos sachês e ela me disse que a especificação passa por você. O que um material precisa ter para ser testado aí?

Com a engenharia, deixe o preço de lado e fale de aplicação, tolerância, teste e amostra.

## Caixa postal e ligação não atendida

Não deixe recado longo. Desligue, tente em outro horário e mande um email curto dizendo que ligou. Varie entre manhã e tarde. Troca de turno, almoço e fechamento de mês são ruins em muitas fábricas, e cada uma tem sua rotina, então anote quando a pessoa atende.

## O que anotar

Logo depois da ligação, registre com quem falou, quem fornece hoje, qual problema apareceu, quem mais decide e a data do próximo passo. Um [CRM](/blog/crm-ferramentas-industrias) facilita, mas o hábito importa mais do que a ferramenta.

Uma vez por semana, ouça ou releia algumas conversas e veja onde elas param. Se é na recepção, faltam nomes na [lista de empresas](/blog/lista-empresas-prospeccao). Se é logo na abertura, o motivo está genérico. Se a conversa vai bem e nada é marcado, falta propor o próximo passo.

## A ligação dentro da sequência

A ligação funciona melhor combinada com outros canais. No modelo de [cadência de prospecção B2B](/blog/cadencia-prospeccao-b2b), ela aparece depois de alguns emails, mas pode vir antes se o comprador do seu setor atende bem o telefone. O processo inteiro está no guia de [prospecção B2B para indústrias](/blog/prospeccao-b2b-industrias).

---

*Quer um roteiro de ligação feito para o comprador do seu setor? [Agende um diagnóstico gratuito](/#formulario).*`,
  },
  {
    slug: "email-prospeccao-b2b",
    titleTag: "Email de Prospecção B2B: Modelos para Compras e Engenharia",
    metaDescription: "Modelos de email de prospecção B2B para indústria, separados para compras e engenharia, com assunto, pergunta final e cuidados para não cair no spam.",
    h1: "Email de Prospecção B2B: Modelos para Comprador e Engenharia",
    category: "Prospecção",
    cluster: "prospeccao",
    isPillar: false,
    internalLinks: ["prospeccao-b2b-industrias", "cadencia-prospeccao-b2b", "cold-call-industrias", "lista-empresas-prospeccao"],
    date: "2026-12-23",
    published: true,
    content: `"Somos uma empresa com 30 anos de tradição, comprometida com a qualidade." O comprador recebe esse email todo dia, de fornecedores diferentes, e apaga todos do mesmo jeito.

Um email de prospecção não precisa contar a história da empresa. Precisa mostrar que você sabe o que aquela fábrica faz e terminar com uma pergunta fácil de responder. Seguem modelos separados por quem vai ler, porque compras e engenharia não se interessam pela mesma coisa.

## O que um bom email de prospecção tem

- **Assunto** que parece escrito por uma pessoa: "embalagem da linha de sachês", e não "Soluções em embalagens"
- **Primeira linha** sobre a empresa de quem lê
- **Um problema** que você resolve, só um
- **Uma pergunta** que dá para responder em uma linha
- **Assinatura** com nome, empresa, telefone e site

Tudo isso em até cinco ou seis linhas, sem anexo. O catálogo entra depois, quando alguém pedir.

## Modelos para compras

O comprador pensa em preço, prazo, risco de parar a produção e trabalho para cadastrar um fornecedor novo. Todos os exemplos são ilustrativos. Troque o que está entre colchetes.

### Primeiro contato

> Assunto: embalagem da linha de sachês
>
> Olá, [Nome]. Vi que a [empresa] lançou molhos em sachê. Fabricamos embalagem flexível em [cidade], para indústrias de alimentos.
>
> A compra desse item passa por você?
>
> [Assinatura]

### Segundo fornecedor

> Assunto: segundo fornecedor de embalagem
>
> [Nome], quando a embalagem vem de um fornecedor só, qualquer atraso dele faz o envase de vocês parar.
>
> Hoje vocês têm uma segunda opção homologada para esse item?

### Cotação comparável

> Assunto: um item para comparar
>
> [Nome], se você me passar a especificação de um item que já compra, devolvo preço e prazo para você comparar com o atual. Sem compromisso de cadastro agora.
>
> Qual item faria sentido testar primeiro?

### Orçamento que não fechou

> Assunto: orçamento de [mês]
>
> [Nome], em [mês] fizemos um orçamento de [item] para vocês e ele não avançou. Ainda compram esse item?
>
> Se o que pesou foi [preço ou prazo], posso refazer com a condição de hoje.

## Modelos para engenharia e produção

Quem é da área técnica quer saber se funciona. Preço e condição comercial atrapalham aqui. Fale de aplicação, falha, teste e especificação.

### Problema de processo

> Assunto: selagem em velocidade alta
>
> Olá, [Nome]. Em envase de sachê, é comum a selagem falhar quando a máquina ganha velocidade.
>
> Isso acontece na linha de vocês? Se sim, em qual filme?

### Teste ou amostra

> Assunto: amostra para teste na linha
>
> [Nome], posso enviar uma amostra na medida que vocês usam para um teste na máquina. Você me diz depois o que funcionou e o que não funcionou.
>
> O que eu preciso saber para mandar a amostra certa?

### Indicação de compras

> Assunto: conversa com a [compradora]
>
> [Nome], falei com a [compradora] sobre a embalagem dos sachês, e ela me disse que a especificação é com você.
>
> Quais requisitos um material precisa atender para entrar em teste?

Só use este último se a conversa aconteceu de verdade.

## Modelo de encerramento

> Assunto: encerro por aqui
>
> [Nome], não quero encher sua caixa. Vou parar os contatos por enquanto. Posso voltar a falar com você daqui a três meses?

## Antes e depois

**Antes:**

> Prezados, somos líderes em soluções de embalagens com alto padrão de qualidade e atendimento diferenciado. Segue nosso catálogo em anexo. Ficamos à disposição para uma reunião.

**Depois:**

> Olá, [Nome]. Vi que a [empresa] está com uma linha nova de molhos em sachê. Fazemos embalagem flexível para esse tipo de envase. É você quem cuida dessa compra?

O segundo é menor, fala da empresa de quem lê e pede uma resposta de uma palavra.

## Como não cair no spam

Parte do resultado se decide antes do texto:

- Peça ao responsável pelo seu email para configurar SPF, DKIM e DMARC, que provam que a mensagem saiu mesmo da sua empresa
- Use um domínio separado para prospecção, para proteger o email dos orçamentos e das notas
- Comece com poucos envios por dia e aumente aos poucos
- Confira os endereços antes, porque muitos emails devolvidos prejudicam o remetente
- Evite anexo, imagem grande e vários links no primeiro contato
- Pare de escrever para quem pedir para sair

Essa última também é questão de lei: email com o nome de uma pessoa é dado pessoal, e a LGPD se aplica. Em caso de dúvida, consulte seu jurídico.

## O que medir

Olhe mais para as respostas do que para as aberturas. A taxa de abertura engana, porque alguns programas de email carregam a mensagem sozinhos, sem ninguém ler.

Se ninguém responde, teste outro assunto e outra primeira linha. Se respondem "não é comigo", o problema está nos cargos da [lista de empresas](/blog/lista-empresas-prospeccao). Se respondem e param, a pergunta seguinte está pedindo demais.

## Um email sozinho faz pouco

Quem não respondeu hoje pode responder a um segundo email ou atender a uma ligação. Coloque estes modelos em uma [cadência de prospecção](/blog/cadencia-prospeccao-b2b) com [telefone](/blog/cold-call-industrias) e LinkedIn. Para ver como tudo se encaixa, leia o guia de [prospecção B2B para indústrias](/blog/prospeccao-b2b-industrias).

---

*Quer emails escritos para os compradores do seu setor? [Agende um diagnóstico gratuito](/#formulario).*`,
  },
  {
    slug: "cadencia-prospeccao-b2b",
    titleTag: "Cadência de Prospecção B2B: Modelo para Vender à Indústria",
    metaDescription: "Modelo de cadência de prospecção B2B de 21 dias para vender à indústria, com emails, mensagens de LinkedIn, ligação e como adaptar ao que você vende.",
    h1: "Cadência de Prospecção B2B: Modelo para Vender à Indústria",
    category: "Prospecção",
    cluster: "prospeccao",
    isPillar: false,
    internalLinks: ["prospeccao-b2b-industrias", "lista-empresas-prospeccao", "cold-call-industrias", "email-prospeccao-b2b", "crm-ferramentas-industrias"],
    date: "2026-12-23",
    published: true,
    content: `O vendedor manda um email para uma fábrica, não recebe resposta e passa para a próxima da lista. Um mês depois, ninguém lembra que aquela empresa existe. Na maior parte das vezes, ela não disse não. Só não estava olhando naquele dia.

A cadência existe para isso: definir antes quantas vezes você vai tentar, por onde e com qual assunto. Abaixo está um modelo pronto para copiar, com as mensagens e as adaptações para cada tipo de venda industrial.

## O que é uma cadência de prospecção

É uma sequência planejada de contatos com a mesma empresa. Cada contato tem dia, canal, assunto e uma pergunta. A sequência tem começo e fim, e o vendedor sabe o que fazer quando acaba.

Ela é uma parte do [processo de prospecção B2B para indústrias](/blog/prospeccao-b2b-industrias). Antes dela vêm a [definição do perfil de cliente](/blog/icp-industria) e a [lista de empresas](/blog/lista-empresas-prospeccao). Sem as duas, a cadência só organiza o contato com a empresa errada.

## Modelo de cadência de 21 dias

O exemplo é ilustrativo: uma empresa de usinagem que quer fornecer peças sob desenho para fabricantes de máquinas agrícolas. O contato principal é o comprador, e o segundo contato é alguém da engenharia.

| Dia | Canal | Para quem | Objetivo |
|-----|-------|-----------|----------|
| 1 | Email | Comprador | Confirmar quem cuida do assunto |
| 2 | LinkedIn | Comprador | Pedir conexão, sem oferta |
| 4 | Email | Comprador | Levantar um problema comum |
| 7 | LinkedIn | Engenharia | Abrir a segunda porta |
| 10 | Email | Comprador | Propor um próximo passo pequeno |
| 14 | Telefone | Comprador | Conversar ao vivo |
| 21 | Email | Comprador | Encerrar e pedir licença para voltar |

### Dia 1, email

> Assunto: peças usinadas para a linha de plantadeiras
>
> Olá, [Nome]. Fazemos peças usinadas sob desenho e vi que vocês fabricam plantadeiras em [cidade]. A compra desse tipo de item passa por você ou por outra pessoa?

A pergunta é fácil de responder e já corrige a lista se o contato estiver errado.

### Dia 2, LinkedIn

> Olá, [Nome]. Trabalho com usinagem para fabricantes de máquinas e acompanho o setor. Gostaria de me conectar.

### Dia 4, email

> Assunto: lote pequeno no meio da safra
>
> [Nome], uma situação que costuma aparecer em máquina agrícola é precisar de lote pequeno com urgência, quando o fornecedor principal está com a fábrica cheia. Como vocês resolvem isso hoje?

### Dia 7, LinkedIn para a engenharia

> Olá, [Nome]. Estou falando com a área de compras sobre peças usinadas. Do lado técnico, existe algum item que dá retrabalho ou atraso com frequência?

### Dia 10, email

> Assunto: cotação de um item
>
> [Nome], uma forma simples de testar: você me manda o desenho de um item que já compra e eu devolvo preço e prazo para comparar. Pode ser?

### Dia 14, telefone

> [Nome], aqui é [seu nome], da [empresa]. Escrevi sobre peças usinadas e queria entender uma coisa: hoje vocês têm um segundo fornecedor para esses itens ou está tudo concentrado em um?

O roteiro completo da ligação, com a passagem pela recepção, está no artigo sobre [cold call para indústria](/blog/cold-call-industrias).

### Dia 21, email

> Assunto: encerro por aqui
>
> [Nome], não quero insistir fora de hora. Vou parar os contatos e, se fizer sentido, volto daqui a três meses. Se o assunto aparecer antes, é só responder este email.

## Como adaptar ao que você vende

Os 21 dias são um ponto de partida, não uma regra.

| Situação | O que mudar |
|----------|-------------|
| Item de reposição ou consumo | Encurte para cerca de duas semanas e ligue já na primeira |
| Máquina ou projeto de valor alto | Espace mais os contatos e envolva engenharia e produção desde o início |
| Empresa pequena, em que o dono compra | Comece pelo telefone |
| Cliente inativo ou orçamento perdido | Pule a apresentação e cite o histórico na primeira linha |
| Contato feito em feira | Comece em até dois dias, lembrando a conversa no estande |

## O que fazer em cada desfecho

**Respondeu com interesse.** Pare a sequência na hora e marque a conversa. Uma mensagem automática depois de uma resposta mostra que ninguém está lendo.

**Respondeu "agora não".** Pergunte quando faz sentido voltar e registre a data. Esse contato vale mais do que uma empresa nova na lista.

**Indicou outra pessoa.** Recomece com ela citando quem indicou.

**Pediu para não ser contatado.** Retire da lista e marque no CRM, para que outro vendedor não ligue no mês seguinte.

**Não respondeu.** Tire da fila e tente de novo em cerca de 90 dias, com outro assunto.

## Quantas empresas colocar por semana

A conta começa no tempo do vendedor, não na meta. Cada empresa que entra gera sete contatos ao longo de três semanas. Se você coloca 20 empresas novas toda semana, a partir da terceira terá perto de 140 contatos semanais para fazer, quase 30 por dia útil.

Para quem também atende cliente e faz orçamento, é muito. Comece com 5 a 10 empresas por semana, veja se a rotina se mantém por um mês e só então aumente.

## Onde registrar

Uma planilha segura o começo, desde que tenha a data do próximo contato. Quando a quantidade de empresas cresce, um [CRM para indústria](/blog/crm-ferramentas-industrias) passa a avisar o que vence no dia. O essencial é que cada empresa tenha sempre um próximo passo com data.

## Como saber se está funcionando

Acompanhe em qual contato as respostas aparecem. Se quase tudo vem na ligação, antecipe o telefone. Se o primeiro email traz só "não sou eu", a lista está com os cargos errados. Se as pessoas respondem e a conversa não avança, reveja a pergunta que propõe o próximo passo.

Mude uma coisa por vez e espere a sequência terminar antes de concluir. Trocar mensagem, canal e lista na mesma semana não deixa saber o que fez diferença.

<!--faq-->

---

*Quer uma cadência montada para o que a sua indústria vende? [Agende um diagnóstico gratuito](/#formulario).*`,
    faq: [
      {
        question: "Quantos contatos deve ter uma cadência de prospecção B2B?",
        answer: "O modelo deste artigo usa 7 contatos em 21 dias, alternando email, LinkedIn e telefone. É um ponto de partida: item de reposição pede uma sequência mais curta, e projeto de valor alto pede contatos mais espaçados.",
      },
      {
        question: "O que fazer quando a empresa não responde à cadência?",
        answer: "Encerre a sequência, tire a empresa da fila e tente de novo em cerca de 90 dias, com outro assunto.",
      },
      {
        question: "Quantas empresas colocar na cadência por semana?",
        answer: "Para quem também atende cliente e faz orçamento, de 5 a 10 empresas novas por semana é um bom começo. Aumente só depois de manter a rotina por um mês.",
      },
    ],
  },
  {
    slug: "linkedin-vendas-industria",
    titleTag: "LinkedIn para Vendas na Indústria: Guia Prático B2B",
    metaDescription: "Como usar o LinkedIn para vender para indústrias B2B. Perfil, conexões, mensagens e Social Selling com exemplos.",
    h1: "Como Usar LinkedIn para Vender para Indústrias",
    category: "Prospecção",
    cluster: "prospeccao",
    isPillar: false,
    internalLinks: ["prospeccao-b2b-industrias", "outbound-industrial", "cadencia-prospeccao-b2b", "prospeccao-ativa-b2b"],
    date: "",
    published: false,
    content: "",
  },
  {
    slug: "prospeccao-ativa-b2b",
    titleTag: "Prospecção Ativa B2B: Como Abrir Contas sem Indicação",
    metaDescription: "Prospecção ativa B2B para indústrias que vivem de indicação: como começar em quatro semanas, o que dizer no primeiro contato e o que esperar em 90 dias.",
    h1: "Prospecção Ativa B2B: Como Abrir Contas Novas sem Indicação",
    category: "Prospecção",
    cluster: "prospeccao",
    isPillar: false,
    internalLinks: ["prospeccao-b2b-industrias", "icp-industria", "cadencia-prospeccao-b2b", "equipe-comercial-industria"],
    date: "2026-12-23",
    published: true,
    content: `Indicação é um ótimo jeito de vender. O cliente chega confiando em você, negocia menos e fecha mais rápido. O problema é que você não escolhe quando ela vem, de qual setor nem de que tamanho.

Prospecção ativa B2B é ir até as empresas que você quer atender, em vez de esperar. Este artigo trata da parte prática para uma indústria que sempre viveu de indicação: como começar, quanto tempo reservar e o que esperar nos primeiros 90 dias.

## O que muda em relação à indicação

| | Indicação | Prospecção ativa |
|---|---|---|
| Quem escolhe a empresa | Quem indicou | Você |
| Confiança no início | Alta | Precisa ser construída |
| Volume | Fora do seu controle | Depende do tempo dedicado |
| Setores novos | Raro, porque quem indica conhece gente parecida | Possível, é só escolher a lista |
| Primeira conversa | "Fulano falou de vocês" | Você precisa de um bom motivo |

Uma não elimina a outra. Continue pedindo indicação aos bons clientes e use a prospecção ativa para o que ela não alcança.

## Quando a prospecção ativa faz sentido

- Poucos clientes concentram a maior parte do faturamento
- Uma máquina nova abriu capacidade que a carteira atual não ocupa
- Você quer entrar em outro setor ou outra região
- As vendas caíram e ninguém sabe dizer de onde virá o próximo pedido

E quando ela pode esperar: se a fábrica já atrasa entregas, trazer cliente novo só aumenta o problema. Resolva a capacidade antes, ou prospecte apenas empresas que compram para daqui a alguns meses.

## Como começar em quatro semanas

### Semana 1: escolha um alvo

Olhe seus melhores clientes e defina um setor e uma região. Um só. O passo a passo está no artigo sobre [ICP na indústria](/blog/icp-industria).

### Semana 2: monte a lista

Junte de 30 a 50 empresas com esse perfil, com o nome de quem compra e de quem usa o item. Inclua os orçamentos perdidos e os clientes inativos. Veja [como montar a lista de empresas](/blog/lista-empresas-prospeccao).

### Semana 3: prepare as mensagens

Escreva os emails e o roteiro da ligação antes de começar. Use os [modelos de email de prospecção](/blog/email-prospeccao-b2b) e o [roteiro de cold call](/blog/cold-call-industrias) como base e troque os exemplos pelo que acontece no seu setor.

### Semana 4: comece com poucas empresas

Coloque de 5 a 10 empresas em uma [cadência de 21 dias](/blog/cadencia-prospeccao-b2b). Nas semanas seguintes, acrescente outras. É melhor manter um ritmo pequeno do que disparar para a lista inteira e não conseguir responder.

## Como abrir conversa sem ninguém ter indicado

Sem o nome de alguém para citar, o motivo do contato precisa vir da própria empresa. Alguns que funcionam na indústria:

- **Mudança visível:** produto novo, ampliação, vaga aberta para operador, filial
- **Problema do processo:** algo que costuma dar errado naquele tipo de fabricação
- **Risco de fornecimento:** item comprado de um fornecedor só
- **Proximidade:** você está a poucos quilômetros e consegue entregar lote menor

Exemplo ilustrativo, de uma empresa de usinagem escrevendo para um fabricante de máquinas:

> Vi que vocês abriram vaga para montador, então imagino que a produção esteja aumentando. As peças usinadas de vocês vêm de um fornecedor só ou já têm um segundo?

A confiança que a indicação daria no primeiro minuto você constrói com coisas pequenas: responder no prazo, mandar uma amostra, cotar um item simples, convidar para conhecer a fábrica.

## Quem faz e em que horário

Se depender de sobrar tempo, não acontece. Reserve um bloco fixo, por exemplo duas manhãs por semana, sem orçamento nem atendimento no meio. Em muitas indústrias quem começa é o próprio dono, que conhece o produto e consegue conversar com qualquer área. O cuidado é registrar tudo, para depois passar a rotina adiante.

Quando houver mais de um vendedor, vale discutir a divisão de funções. O artigo sobre [equipe comercial na indústria](/blog/equipe-comercial-industria) mostra as opções.

## O que esperar em 90 dias

Venda industrial tem ciclo longo, então cobrar pedido no primeiro mês leva a desistir cedo. Acompanhe o que vem antes do pedido:

| Período | O que observar |
|---------|----------------|
| Primeiro mês | Contatos feitos conforme o combinado e correção da lista |
| Segundo mês | Respostas, conversas e visitas marcadas |
| Terceiro mês | Cotações e amostras em andamento, primeiras propostas |

O primeiro pedido pode sair antes ou depois disso, conforme o que você vende. Um item de reposição anda mais rápido do que uma peça que precisa de homologação. Registre cada oportunidade no [funil de vendas](/blog/funil-vendas-industrial) para enxergar onde ela está.

## Sinais de que é hora de ajustar

**Ninguém responde.** Reveja a lista e o motivo do contato antes de aumentar o volume.

**Respondem, mas não são compradores do seu item.** O perfil está largo demais.

**Pedem cotação e somem.** Falta entender a necessidade antes de mandar preço.

**A rotina parou.** Quase sempre é porque a fábrica encheu. Diminua a quantidade, mas não zere, ou a queda aparece alguns meses depois.

Se quiser ver canais, ferramentas e métricas em detalhe, continue no guia de [prospecção B2B para indústrias](/blog/prospeccao-b2b-industrias).

---

*Quer sair da dependência de indicação? [Agende um diagnóstico gratuito](/#formulario) e veja por onde começar na sua indústria.*`,
    faq: [
      {
        question: "O que é prospecção ativa B2B?",
        answer: "É ir até as empresas que você quer atender, em vez de esperar que elas cheguem. Sua equipe escolhe a lista e faz o primeiro contato.",
      },
      {
        question: "Prospecção ativa substitui a indicação?",
        answer: "Não. Continue pedindo indicação aos bons clientes e use a prospecção ativa para entrar em setores, regiões e empresas que a indicação não alcança.",
      },
    ],
  },
  {
    slug: "lista-empresas-prospeccao",
    titleTag: "Lista de Empresas para Prospecção: Como Montar na Indústria",
    metaDescription: "Como montar uma lista de empresas para prospecção na indústria: onde buscar, como filtrar por CNAE, quais campos preencher e o que conferir antes de ligar.",
    h1: "Como Montar uma Lista de Empresas para Prospectar na Indústria",
    category: "Prospecção",
    cluster: "prospeccao",
    isPillar: false,
    internalLinks: ["prospeccao-b2b-industrias", "icp-industria", "cadencia-prospeccao-b2b", "cold-call-industrias"],
    date: "2026-12-23",
    published: true,
    content: `Uma lista ruim faz um bom vendedor parecer ruim. Ele liga para empresa que fechou, fala com quem saiu do cargo há um ano e oferece peça para uma fábrica que nem usa aquele material. No fim da semana, a conclusão é que prospecção não dá resultado.

Montar a lista é um trabalho separado de prospectar, e vale fazer antes. Este é um roteiro para sair do zero com uma lista que dá para usar.

## Comece pelo que já está dentro da empresa

Antes de comprar base ou abrir o LinkedIn, junte o que a sua indústria já tem:

- Orçamentos enviados que não viraram pedido nos últimos dois anos
- Clientes que pararam de comprar
- Contatos de feiras que ficaram em cartões e planilhas
- Pedidos de cotação recusados por falta de capacidade ou de prazo na época

Essas empresas já conhecem você ou já mostraram que compram o que você faz. O financeiro costuma ter a relação de clientes inativos no sistema de notas, e o histórico de orçamentos quase sempre está no email de alguém.

## Descubra o CNAE de quem compra de você

CNAE é o código que identifica a atividade de cada empresa no CNPJ. Pegue seus dez melhores clientes, consulte o CNPJ de cada um no site da Receita Federal e anote a atividade principal. É comum aparecerem dois ou três códigos repetidos, e eles viram o seu filtro.

Se quiser fornecer para um setor novo, a busca de atividades do IBGE mostra o código a partir de uma palavra. Fabricantes de molhos e temperos, por exemplo, ficam no 1095-3/00, e fabricantes de máquinas agrícolas, no 2833-0/00.

Dois cuidados. O código é declarado pela própria empresa e às vezes não reflete o que ela faz hoje. E uma fábrica pode ter a atividade que interessa como secundária, então filtrar só pela principal deixa gente de fora.

## Onde encontrar as empresas

| Fonte | O que você consegue | Limite |
|-------|---------------------|--------|
| Dados abertos do CNPJ, da Receita Federal | Empresas por CNAE, cidade e situação cadastral | Arquivos grandes, que exigem alguém que saiba filtrar |
| Ferramentas pagas de lista | Os mesmos filtros já prontos | Custo, e contatos que podem estar velhos |
| Sindicatos e associações do setor | Empresas ativas do segmento | Nem todos publicam a relação |
| Expositores de feiras | Empresas que estão investindo em vender | Pequenos fabricantes ficam de fora |
| LinkedIn | Nome e cargo de quem trabalha lá | Pouca gente de chão de fábrica atualiza o perfil |
| Google Maps no distrito industrial | Quem está perto de você | Trabalho manual |

A visita também conta. O vendedor que já vai atender um cliente num distrito industrial pode anotar as fábricas vizinhas e pesquisar depois.

## Quais informações colocar na lista

Uma linha por empresa, com o mínimo para decidir e agir:

| Campo | Para que serve |
|-------|----------------|
| Empresa e CNPJ | Evita duplicar e permite conferir se está ativa |
| Cidade | Frete e roteiro de visita |
| O que fabrica | Assunto da primeira mensagem |
| Contato 1, em compras | Quem negocia |
| Contato 2, área técnica | Quem usa ou especifica |
| Telefone e email conferidos | Contato que chega |
| Motivo para estar na lista | Obriga a justificar a escolha |
| Prioridade | Ordem de contato |
| Próximo passo e data | Evita que a empresa seja esquecida |

O campo que mais ajuda é o motivo. Se você não consegue escrever em uma frase por que aquela fábrica compraria de você, ela ainda não está pronta para receber contato.

## Como priorizar

Dê prioridade A, B ou C usando o seu [perfil de cliente ideal](/blog/icp-industria):

- **A:** fabrica algo que usa o seu item, tem porte adequado e há um motivo recente, como expansão ou linha nova
- **B:** tem o perfil, mas sem motivo recente
- **C:** falta confirmar se usa o que você vende

Comece pelas A. As C voltam para pesquisa e só recebem contato depois de confirmadas.

## Confira antes de ligar

Separe um horário só para isso. Para cada empresa, veja se o CNPJ está ativo, se o site funciona, se ela ainda fabrica o que você imagina e se a pessoa continua no cargo. Uma ligação curta para a recepção confirma quem é o comprador.

Cinquenta empresas conferidas dão mais conversa do que uma planilha com cinco mil linhas que ninguém abriu.

## Comprar lista pronta vale a pena?

Pode ajudar para ter o nome das empresas, que é dado público. O problema está nos contatos: email genérico, telefone do contador e gente que já saiu. Peça uma amostra do seu segmento e teste antes de pagar.

Lembre também que nome, email e telefone de uma pessoa são dados pessoais, e a LGPD vale mesmo no contato profissional. Saiba de onde veio cada contato, use só o necessário e retire quem pedir para sair. Em caso de dúvida, fale com seu jurídico.

## Da lista para o contato

Com as primeiras 30 a 50 empresas prontas, coloque de 5 a 10 por semana em uma [cadência de prospecção](/blog/cadencia-prospeccao-b2b). O que você aprender nas conversas volta para a lista: segmentos que respondem ganham mais empresas, e os que nunca avançam saem.

O passo anterior e os seguintes estão no guia de [prospecção B2B para indústrias](/blog/prospeccao-b2b-industrias).

---

*Quer ajuda para definir e montar a lista da sua indústria? [Agende um diagnóstico gratuito](/#formulario).*`,
  },
  {
    slug: "icp-industria",
    titleTag: "ICP na Indústria: Como Escolher Quais Empresas Prospectar",
    metaDescription: "Veja como definir o ICP B2B da sua indústria a partir da própria carteira, com exemplo preenchido, critérios que eliminam empresas e um jeito de dar nota.",
    h1: "ICP na Indústria: Como Escolher Quais Empresas Prospectar",
    category: "Prospecção",
    cluster: "prospeccao",
    isPillar: false,
    internalLinks: ["prospeccao-b2b-industrias", "lista-empresas-prospeccao", "metricas-gestao-comercial-industria", "email-prospeccao-b2b"],
    date: "2026-12-23",
    published: true,
    content: `Pergunte ao comercial de uma indústria para quem ela vende e a resposta costuma ser "para todo mundo que usa o nosso produto". Pode até ser verdade. Só não ajuda a decidir para quem ligar na segunda-feira.

ICP é a sigla em inglês para perfil de cliente ideal. É a descrição do tipo de empresa que compra bem de você: fecha com menos esforço, paga em dia, volta a comprar e deixa margem. Quem não se encaixa ainda pode comprar, mas não é atrás dele que você vai.

## ICP não é o maior cliente

O maior cliente pode ser o que mais aperta preço, mais pede prazo e mais ocupa a fábrica. Se o perfil for tirado dele, a prospecção vai trazer outros iguais.

Também não é o mercado inteiro. "Indústrias de alimentos" é um setor. "Fabricantes de molhos e temperos com envase próprio, a até 300 km da fábrica" é um perfil, porque permite dizer sim ou não olhando para uma empresa.

## Como tirar o ICP da sua carteira

### 1. Liste os clientes dos últimos dois anos

Use o sistema de notas. Para cada um, levante faturamento, margem, frequência de compra, atraso de pagamento e quanto tempo levou da primeira conversa ao primeiro pedido. Se não tiver tudo, comece com margem e frequência.

### 2. Separe os melhores e os piores

Escolha de cinco a dez clientes que você gostaria de repetir e outros cinco que não gostaria. A comparação ensina mais do que olhar só os bons.

### 3. Procure o que se repete

Compare os dois grupos com estas perguntas:

- O que eles fabricam e em qual volume?
- Que tamanho têm e como é a área de compras?
- Onde ficam?
- O que acontecia na empresa quando compraram pela primeira vez?
- Quem puxou a compra: compras, engenharia, manutenção ou o dono?
- Por que trocaram de fornecedor?

Se os dados não respondem, ligue para três clientes bons e pergunte por que escolheram você. A resposta nem sempre é a que está no seu folheto.

### 4. Escreva os critérios

Transforme os padrões em critérios que alguém de fora consiga conferir. "Empresa inovadora" ninguém consegue checar. "Lançou produto no último ano", sim.

## Exemplo de ICP preenchido

Exemplo ilustrativo, de um fabricante de embalagens plásticas flexíveis:

| Critério | Definição |
|----------|-----------|
| Segmento | Molhos, temperos e condimentos |
| Processo | Envase próprio e automático |
| Porte | De 50 a 300 funcionários |
| Região | Até 300 km da fábrica |
| Quem decide | Gerente de compras, com aval da produção |
| Sinal de compra | Produto novo, troca de máquina ou problema com o fornecedor atual |
| Fora do perfil | Quem terceiriza o envase, ou compra abaixo do lote mínimo |

A última linha é a que mais economiza tempo. Defina o que tira uma empresa da lista: lote mínimo, distância, certificação que você não tem, prazo de pagamento que o caixa não aguenta.

## Como dar nota para cada empresa

Nem todo critério tem o mesmo peso. Um jeito simples é separar em dois grupos:

**Eliminatórios.** Se não atender, a empresa sai. No exemplo, envase próprio e lote mínimo.

**Classificatórios.** Cada um vale um ponto: região, porte, sinal de compra recente e contato já identificado. Quem soma três ou quatro recebe contato primeiro.

Com isso, duas pessoas olhando para a mesma empresa chegam à mesma conclusão. Hoje, provavelmente, cada vendedor usa o próprio faro.

## A empresa certa e a pessoa certa

O ICP descreve a empresa. Dentro dela há pessoas com preocupações diferentes. Compras olha preço, prazo e risco de ficar sem fornecimento. A produção quer que a máquina não pare. A engenharia quer que o item atenda à especificação.

Anote quem costuma participar da decisão nos seus melhores clientes. Isso define os cargos que entram na lista e muda o texto do [email de prospecção](/blog/email-prospeccao-b2b).

## E se a indústria atende vários setores?

Faça um perfil por setor, mas prospecte um de cada vez. Com um setor só, o vendedor aprende o vocabulário, repete o que funciona e ganha referência para citar. Escolha o que junta boa margem com capacidade livre na fábrica.

## Quando revisar

Reveja a cada seis meses, ou antes se a fábrica mudar: máquina nova, perda de um cliente grande, outra linha de produto. Olhe também os motivos de perda. Se muitas propostas caem por preço no mesmo segmento, talvez ele não seja o seu perfil. Os [indicadores comerciais](/blog/metricas-gestao-comercial-industria) mostram isso.

## O próximo passo

Com os critérios escritos em uma página, monte a [lista de empresas para prospectar](/blog/lista-empresas-prospeccao). Se quiser ver onde o ICP entra no processo inteiro, leia o guia de [prospecção B2B para indústrias](/blog/prospeccao-b2b-industrias).

---

*Quer definir o ICP da sua indústria com base na sua carteira? [Agende um diagnóstico gratuito](/#formulario).*`,
  },
  {
    slug: "feiras-industriais-funil",
    titleTag: "Feiras Industriais: Como Usar para Alimentar o Funil de Vendas",
    metaDescription: "Transforme contatos de feiras industriais em oportunidades reais. Estratégia antes, durante e depois do evento.",
    h1: "Como Usar Feiras Industriais para Alimentar o Funil de Vendas",
    category: "Prospecção",
    cluster: "prospeccao",
    isPillar: false,
    internalLinks: ["prospeccao-b2b-industrias", "icp-industria", "prospeccao-ativa-b2b", "marketing-digital-industrias"],
    date: "",
    published: false,
    content: "",
  },

  // ═══════════════════════════════════════════════════════════════════
  // PILAR 2: Funil de Vendas Industrial
  // ═══════════════════════════════════════════════════════════════════
  {
    slug: "funil-vendas-industrial",
    titleTag: "Funil de Vendas Industrial: Como Montar o Seu [2026]",
    metaDescription: "Guia completo para montar um funil de vendas B2B industrial. Etapas, qualificação, conversão e exemplos práticos.",
    h1: "Funil de Vendas Industrial: Como Montar o Seu",
    category: "Funil de Vendas",
    cluster: "funil",
    isPillar: true,
    internalLinks: ["etapas-funil-vendas-b2b", "qualificar-leads-industriais", "encurtar-ciclo-vendas-industrial", "follow-up-b2b", "taxa-conversao-propostas-industriais", "venda-consultiva-industrias", "objecoes-vendas-industriais", "prospeccao-b2b-industrias", "marketing-digital-industrias"],
    date: "2026-03-26",
    updated: "2026-12-27",
    published: true,
    content: `Pergunte ao dono de uma indústria quantos orçamentos estão abertos hoje e quanto eles somam. Muitas vezes, a resposta está na cabeça do vendedor ou espalhada em emails.

O funil de vendas industrial organiza isso. Ele mostra em que etapa está cada oportunidade, do primeiro contato ao pedido, onde elas param e quanto você pode faturar nos próximos meses.

Este guia mostra como montar o seu, etapa por etapa.

## O que é um funil de vendas industrial?

É a sequência de etapas que um possível cliente percorre até comprar. Chama funil porque entra muita empresa no começo e sai um número menor de pedidos no fim.

Na indústria, esse caminho costuma ser mais demorado do que no varejo:

- O valor é alto, e ninguém decide por impulso.
- Compras, engenharia, diretoria e financeiro opinam.
- Entre o primeiro contato e o pedido, passam semanas ou meses.
- O produto precisa atender a uma especificação técnica.

Com tanto tempo e tanta gente no meio, é fácil perder um orçamento de vista. O funil existe para isso não acontecer.

## As 6 etapas do funil de vendas industrial

Cada etapa precisa de um critério de saída: o fato que autoriza a oportunidade a avançar. Sem ele, cada vendedor classifica de um jeito e o funil deixa de ser confiável.

### Etapa 1: Prospecção (Topo do Funil)

Você escolhe empresas com perfil para comprar e faz o primeiro contato, por email, LinkedIn, telefone ou feira. A montagem da lista, os canais e a cadência estão no guia de [prospecção B2B para indústrias](/blog/prospeccao-b2b-industrias).

**Avança quando:** a empresa respondeu e mostrou interesse.

O que acompanhar:
- Empresas procuradas por semana
- Quantas responderam (acima de 5% é uma boa meta para começar)
- Tempo até a primeira resposta

### Etapa 2: Qualificação

A empresa respondeu. Agora descubra se vale a pena gastar a hora da engenharia com ela. Quatro perguntas ajudam, e o método tem até nome, BANT, pelas iniciais em inglês:

| Critério | O que perguntar |
|----------|----------------|
| **Orçamento** (Budget) | "Vocês já têm verba separada para esse projeto?" |
| **Autoridade** (Authority) | "Quem mais participa dessa decisão?" |
| **Necessidade** (Need) | "O que acontece se isso não for resolvido nos próximos meses?" |
| **Prazo** (Timeline) | "Quando vocês precisam disso funcionando?" |

Faça as perguntas no meio da conversa. Disparadas em sequência, elas parecem interrogatório.

**Avança quando:** você sabe qual é o problema, se há verba e para quando é.

### Etapa 3: Apresentação / Reunião técnica

É a hora de entender a aplicação em detalhe: a máquina, o volume, a tolerância, o que já foi tentado. Pode ser visita, chamada de vídeo ou demonstração.

Muito vendedor pula esta etapa e manda logo o preço. Depois, a proposta volta porque o material não servia ou porque faltou ouvir a engenharia.

- Leve perguntas prontas, além da apresentação
- Chame o técnico da sua equipe quando a dúvida for de aplicação
- Anote as palavras do cliente, porque elas vão para a proposta
- Descubra quem mais precisa aprovar

**Avança quando:** a necessidade está clara, você sabe quem decide e há uma data para o próximo passo.

### Etapa 4: Proposta

O comprador vai comparar a sua proposta com outras, às vezes sem você por perto. Ela precisa se explicar sozinha:

1. **O problema dele**, nas palavras que ele usou na reunião
2. **O que você vai entregar**, com a especificação técnica
3. **O que ele ganha**, como menos parada, menos refugo ou prazo menor
4. **O preço**, com as condições de pagamento
5. **O prazo**, com início e entrega
6. **O próximo passo**, com uma data para vocês conversarem

**Avança quando:** quem decide recebeu a proposta e confirmou que leu.

### Etapa 5: Negociação

Raramente a primeira proposta é aceita como está. O cliente pede ajuste na especificação, discute preço, espera a diretoria ou quer conhecer a fábrica.

O risco maior aqui é o silêncio. O comprador se enrola com uma urgência da produção, sua proposta desce na caixa de entrada, e o concorrente que ligou naquela semana leva o pedido.

- Pergunte quais são os passos da aprovação e anote as datas
- Volte a falar a cada 3 a 5 dias úteis, sempre com um assunto novo
- Descubra a objeção de verdade: preço, prazo, confiança ou uma disputa interna
- Ofereça o contato de um cliente parecido, com a autorização dele

**Avança quando:** há um acordo verbal ou o pedido de compra.

### Etapa 6: Fechamento

O pedido entrou, e ainda há trabalho para o comercial:

- Formalizar o contrato
- Passar para a produção tudo o que foi prometido
- Apresentar ao cliente quem cuida do pedido dali em diante
- Marcar uma conversa depois da primeira entrega

Essa última conversa costuma render o próximo pedido ou uma indicação.

## Como dimensionar seu funil

Faça a conta de trás para frente, começando pela meta. Os números abaixo são um exemplo:

| Dado | Valor |
|------|-------|
| Meta mensal de faturamento | R$ 500.000 |
| Valor médio por venda | R$ 50.000 |
| Vendas necessárias | 10 por mês |
| Propostas que viram venda | 25% |
| Propostas necessárias | 40 por mês |
| Reuniões que viram proposta | 50% |
| Reuniões necessárias | 80 por mês |
| Empresas procuradas que aceitam reunião | 10% |
| **Empresas a procurar** | **800 por mês** |

Oitocentas empresas por mês é muito para um time pequeno, e é bom descobrir isso antes de prometer a meta. A mesma tabela mostra a saída: se as propostas que viram venda passarem de 25% para 40%, você precisa procurar 500.

Refaça a conta com os seus números. Se parte das vendas vem de clientes atuais ou de indicação, desconte antes.

## Ferramentas para gerenciar o funil

| Para quê | Para começar | Quando crescer |
|---------|-------------------|-----------------|
| Controle do funil | Planilha ou CRM gratuito | CRM pago (HubSpot, Pipedrive) |
| Prospecção | LinkedIn e email manual | Sales Navigator e ferramenta de envio |
| Retornos | Agenda com lembretes | CRM com avisos automáticos |
| Propostas | Word ou PDF | Modelo dentro do CRM |
| Números | Planilha | Painel do CRM |

Eu começaria já com um CRM gratuito. A planilha dá conta de umas 20 ou 30 oportunidades; depois disso, os retornos começam a passar em branco.

## Os 5 erros mais comuns no funil industrial

### 1. Não ter etapas definidas
Tudo vira "em andamento". Você olha para 50 nomes e não sabe quais têm chance de fechar neste mês.

### 2. Não qualificar leads
A engenharia passa dois dias orçando para uma empresa que só queria um preço para comparar. Pergunte cedo sobre verba, prazo e quem decide.

### 3. Proposta sem reunião técnica
Sem conhecer a aplicação, você cota o item errado ou disputa só no preço.

### 4. Follow-up fraco
O orçamento sai, ninguém marca o retorno, e o vendedor lembra dele um mês depois. Toda proposta precisa sair com a data da próxima ligação.

### 5. Não medir nada
Sem os números, você treina o time em prospecção quando o vazamento está na proposta.

## Métricas essenciais do funil

| O que medir | O que mostra | Referência |
|---------|-------------|---------------|
| Passagem de uma etapa para outra | Onde o funil trava | Compare com o seu histórico |
| Tempo até fechar | Quanto a venda demora | Depende do valor e do produto |
| Valor médio por venda | Se os descontos estão crescendo | Compare com o seu histórico |
| Propostas que viram venda | Qualidade da proposta e do retorno | Acima de 20% para começar |
| Motivos de perda | Por que o cliente não comprou | Veja o que mais se repete |

Olhe toda semana, junto com o time. Quando um número cair, pegue três oportunidades daquela etapa e pergunte o que aconteceu com cada uma.

## Como a Salesorbius ajuda

Eu monto o funil com a sua equipe: definimos as etapas e os critérios, configuro o CRM, escrevo as perguntas de qualificação e treino o time para usar. Depois, acompanho os números até a rotina firmar.

## Próximos passos

Para colocar o funil em pé:

- [Como prospectar clientes B2B na indústria](/blog/prospeccao-b2b-industrias), para alimentar o topo
- [Como escolher e implementar um CRM industrial](/blog/crm-ferramentas-industrias), para registrar cada oportunidade
- [Indicadores comerciais para acompanhar toda semana](/blog/metricas-gestao-comercial-industria), para achar onde o funil trava
- [Como estruturar a equipe comercial](/blog/equipe-comercial-industria), para definir quem cuida de cada etapa

---

*Quer montar o funil de vendas da sua indústria? [Agende um diagnóstico gratuito](/#formulario) e veja em que etapa os seus orçamentos estão parando.*`,
  },
  {
    slug: "etapas-funil-vendas-b2b",
    titleTag: "Etapas do Funil de Vendas B2B para Indústrias",
    metaDescription: "Conheça as etapas do funil de vendas B2B industrial. Do primeiro contato ao fechamento, com critérios de passagem.",
    h1: "Etapas do Funil de Vendas B2B para Indústrias",
    category: "Funil de Vendas",
    cluster: "funil",
    isPillar: false,
    internalLinks: ["funil-vendas-industrial", "qualificar-leads-industriais", "encurtar-ciclo-vendas-industrial", "prospeccao-b2b-industrias"],
    date: "",
    published: false,
    content: "",
  },
  {
    slug: "qualificar-leads-industriais",
    titleTag: "Como Qualificar Leads Industriais: MQL vs SQL",
    metaDescription: "Aprenda a diferenciar MQL e SQL na indústria B2B. Critérios de qualificação e quando passar o lead para vendas.",
    h1: "Como Qualificar Leads Industriais (MQL vs SQL)",
    category: "Funil de Vendas",
    cluster: "funil",
    isPillar: false,
    internalLinks: ["funil-vendas-industrial", "etapas-funil-vendas-b2b", "encurtar-ciclo-vendas-industrial", "icp-industria"],
    date: "",
    published: false,
    content: "",
  },
  {
    slug: "encurtar-ciclo-vendas-industrial",
    titleTag: "Como Encurtar o Ciclo de Vendas no Setor Industrial",
    metaDescription: "Estratégias práticas para reduzir o ciclo de vendas B2B na indústria. Qualificação, follow-up e técnicas de fechamento.",
    h1: "Como Encurtar o Ciclo de Vendas no Setor Industrial",
    category: "Funil de Vendas",
    cluster: "funil",
    isPillar: false,
    internalLinks: ["funil-vendas-industrial", "qualificar-leads-industriais", "follow-up-b2b", "crm-ferramentas-industrias"],
    date: "",
    published: false,
    content: "",
  },
  {
    slug: "follow-up-b2b",
    titleTag: "Follow-up B2B: Como Fazer Sem Ser Inconveniente",
    metaDescription: "Técnicas de follow-up B2B para indústrias. Quando, como e quantas vezes acompanhar sem perder o lead.",
    h1: "Follow-up B2B: Como Fazer Sem Ser Inconveniente",
    category: "Funil de Vendas",
    cluster: "funil",
    isPillar: false,
    internalLinks: ["funil-vendas-industrial", "encurtar-ciclo-vendas-industrial", "email-prospeccao-b2b", "cadencia-prospeccao-b2b"],
    date: "",
    published: false,
    content: "",
  },
  {
    slug: "taxa-conversao-propostas-industriais",
    titleTag: "Como Aumentar a Taxa de Conversão de Propostas Industriais",
    metaDescription: "Melhore a conversão de propostas comerciais na indústria B2B. Estrutura, apresentação e técnicas de negociação.",
    h1: "Como Aumentar a Taxa de Conversão de Propostas Industriais",
    category: "Funil de Vendas",
    cluster: "funil",
    isPillar: false,
    internalLinks: ["funil-vendas-industrial", "encurtar-ciclo-vendas-industrial", "follow-up-b2b", "metricas-gestao-comercial-industria"],
    date: "",
    published: false,
    content: "",
  },
  {
    slug: "venda-consultiva-industrias",
    titleTag: "Venda Consultiva para Indústrias: O Que É e Como Aplicar",
    metaDescription: "Entenda o que é venda consultiva e como aplicar na indústria B2B. Técnicas, perguntas e exemplos práticos.",
    h1: "Venda Consultiva para Indústrias: O Que É e Como Aplicar",
    category: "Funil de Vendas",
    cluster: "funil",
    isPillar: false,
    internalLinks: ["funil-vendas-industrial", "qualificar-leads-industriais", "objecoes-vendas-industriais", "marketing-digital-industrias"],
    date: "",
    published: false,
    content: "",
  },
  {
    slug: "objecoes-vendas-industriais",
    titleTag: "Objeções em Vendas Industriais: Como Lidar [Scripts]",
    metaDescription: "As objeções mais comuns em vendas industriais B2B e scripts prontos para contornar cada uma delas.",
    h1: "Como Lidar com Objeções em Vendas Industriais",
    category: "Funil de Vendas",
    cluster: "funil",
    isPillar: false,
    internalLinks: ["funil-vendas-industrial", "venda-consultiva-industrias", "taxa-conversao-propostas-industriais", "cold-call-industrias"],
    date: "",
    published: false,
    content: "",
  },

  // ═══════════════════════════════════════════════════════════════════
  // PILAR 3: Marketing Digital para Indústrias
  // ═══════════════════════════════════════════════════════════════════
  {
    slug: "marketing-digital-industrias",
    titleTag: "Marketing Digital para Indústrias: Guia Prático [2026]",
    metaDescription: "Estratégias de marketing digital para indústrias B2B. SEO, conteúdo, Google Ads e geração de leads com exemplos.",
    h1: "Marketing Digital para Indústrias: Guia Prático",
    category: "Marketing",
    cluster: "marketing",
    isPillar: true,
    internalLinks: ["gerar-leads-industrias", "seo-industrias", "marketing-conteudo-industrias", "google-ads-industrias-b2b", "landing-pages-b2b", "inbound-vs-outbound-industrial", "digitalizar-comercial-industria", "prospeccao-b2b-industrias", "funil-vendas-industrial"],
    date: "2026-03-26",
    updated: "2026-12-27",
    published: true,
    content: `"A gente já tentou marketing digital. Não funcionou."

A história por trás dessa frase costuma ser parecida: a indústria contratou uma agência, anunciou no Instagram, postou fotos de produto e cancelou seis meses depois, porque "não veio nada".

Um anúncio que vende roupa não vende equipamento de R$ 200 mil. O comprador industrial pesquisa, compara, consulta a engenharia e leva meses para decidir. Este guia mostra quais canais combinam com esse jeito de comprar e por onde começar.

## O que NÃO funciona para indústrias

**Instagram com foto de produto e legenda genérica.** O comprador não abre o Instagram para procurar fornecedor de válvula. Quando precisa de uma, vai ao Google ou pergunta para um colega.

**Anúncio que leva para a página inicial do site.** A pessoa procurou um item específico, clicou e caiu numa página que fala da empresa inteira. Ela volta para o Google, e você pagou o clique. O anúncio precisa levar a uma [página feita para aquele produto](/blog/landing-pages-b2b).

**Blog com assunto que ninguém pesquisa.** "5 curiosidades sobre usinagem" rende curtida de funcionário. Escreva sobre [a dúvida que o comprador tem](/blog/marketing-conteudo-industrias) antes de ligar para um fornecedor.

**Depender só de rede social.** Ela ajuda quem já ouviu falar de você a confirmar que a empresa existe e trabalha bem. Para ser encontrado por quem ainda não conhece, o Google costuma render mais.

## O que FUNCIONA para indústrias

### Google como canal de aquisição

Um engenheiro de manutenção que pesquisa "fornecedor de selo mecânico para bomba centrífuga" já sabe o que precisa. Falta escolher de quem comprar. Há duas formas de aparecer para ele:

**SEO (busca orgânica).** São páginas que respondem ao que o seu comprador pesquisa, com informação técnica de verdade: aplicação, medidas, material, norma. Vale também para temas de gestão, como [a escolha de um CRM para a indústria](/blog/crm-ferramentas-industrias). Demora meses, mas a página continua trazendo visita sem custo por clique.

**Google Ads (anúncio).** Você aparece para quem pesquisa os termos do seu setor e paga por clique. Funciona melhor com uma [página dedicada](/blog/landing-pages-b2b), formulário curto e uma oferta clara, como orçamento em 24 horas ou catálogo técnico.

### LinkedIn como canal de relacionamento e prospecção

É a rede em que o comprador aparece com nome, cargo e empresa.

**Para ser conhecido:** mostre a fábrica por dentro, um problema técnico que vocês resolveram, uma opinião sobre o setor. Poucas visualizações já bastam, se forem de compradores do seu ramo.

**Para abrir conversa:** encontre quem decide e escreva uma mensagem pessoal. O LinkedIn entra aqui como um dos canais da [prospecção B2B](/blog/prospeccao-b2b-industrias), junto com email e telefone.

### Email como canal de nutrição e conversão

Alguém baixou o seu catálogo técnico e não pediu orçamento. Em muita indústria, a história acaba aí.

Uma sequência curta de emails mantém a conversa: um explica como escolher o modelo, outro mostra uma aplicação, o terceiro pergunta se a pessoa quer ajuda para especificar. Cada um leva o contato para mais perto da próxima etapa do [funil de vendas](/blog/funil-vendas-industrial). As novidades da empresa ficam de fora.

### Conteúdo técnico como ativo de longo prazo

O anúncio some no dia em que você corta a verba. O artigo continua aparecendo no Google, enquanto for útil e estiver atualizado.

Só que ele precisa ser escrito com quem entende. O engenheiro percebe em poucas linhas quando o autor nunca viu a peça. Entreviste o seu técnico mais antigo: as perguntas que ele responde todo dia por telefone são uma lista de artigos pronta.

## Inbound, outbound ou os dois?

Inbound é atrair quem já procura. Outbound é ir atrás de quem ainda não procurou.

| | Outbound | Inbound |
|---|---|---|
| Como funciona | [Prospecção ativa](/blog/prospeccao-b2b-industrias) por email, LinkedIn e telefone | Google, conteúdo e anúncios |
| Primeiras conversas | Costumam vir em semanas | O anúncio traz rápido; o SEO leva meses |
| O que custa mais | Horas da equipe | Produção de conteúdo e verba de anúncio |

Se você precisa de conversas novas neste trimestre, comece pelo outbound e construa o inbound em paralelo. Os dois se ajudam: o artigo que você escreveu para o Google vira assunto para o email de prospecção, e quem chega pelo site entra no mesmo [funil](/blog/funil-vendas-industrial).

## Marketing sem processo comercial

Imagine que o anúncio funcionou e chegaram 30 pedidos de contato no mês. Quem responde? Em quanto tempo? O que acontece com quem não atendeu na primeira ligação?

Sem resposta para isso, o marketing mostra o relatório com 30 contatos, o comercial diz que eles eram ruins, e ninguém sabe quem tem razão.

Antes de aumentar a verba, defina quem atende, em quanto tempo e quais perguntas faz. Registre tudo no CRM e siga as etapas do [funil de vendas](/blog/funil-vendas-industrial). Se os contatos forem mesmo ruins, você vai conseguir provar e corrigir o anúncio.

## Por onde começar

Não tente fazer tudo ao mesmo tempo. Eu seguiria esta ordem:

1. **Organize o atendimento.** Decida quem responde e em quanto tempo. Se ainda não há rotina comercial, comece pela [prospecção B2B](/blog/prospeccao-b2b-industrias) e pelo [funil de vendas](/blog/funil-vendas-industrial).
2. **Arrume o site.** Quem chega precisa entender logo o que você fabrica, para quem e como pedir um orçamento.
3. **Anuncie no Google** para os poucos termos de quem está pronto para comprar, com uma [página dedicada](/blog/landing-pages-b2b).
4. **Comece o [SEO](/blog/seo-industrias)** pelas perguntas que o seu técnico mais responde.
5. **Use o LinkedIn do dono ou do diretor comercial.** Comprador prefere conversar com uma pessoa a conversar com o logotipo da empresa.

---

*Quer que os contatos do site virem orçamento e pedido? [Agende um diagnóstico gratuito.](/#formulario)*`,
  },
  {
    slug: "gerar-leads-industrias",
    titleTag: "Como Gerar Leads Qualificados para Indústrias B2B",
    metaDescription: "Estratégias comprovadas para gerar leads qualificados para indústrias. Inbound, outbound e canais digitais.",
    h1: "Como Gerar Leads Qualificados para Indústrias",
    category: "Marketing",
    cluster: "marketing",
    isPillar: false,
    internalLinks: ["marketing-digital-industrias", "seo-industrias", "marketing-conteudo-industrias", "prospeccao-b2b-industrias"],
    date: "",
    published: false,
    content: "",
  },
  {
    slug: "seo-industrias",
    titleTag: "SEO para Indústrias: Como Ranquear Palavras-Chave Técnicas",
    metaDescription: "Guia de SEO para indústrias B2B. Como ranquear para palavras-chave técnicas e atrair decisores qualificados.",
    h1: "SEO para Indústrias: Como Ranquear para Palavras-Chave Técnicas",
    category: "Marketing",
    cluster: "marketing",
    isPillar: false,
    internalLinks: ["marketing-digital-industrias", "gerar-leads-industrias", "marketing-conteudo-industrias", "landing-pages-b2b"],
    date: "",
    published: false,
    content: "",
  },
  {
    slug: "marketing-conteudo-industrias",
    titleTag: "Marketing de Conteúdo para Indústrias: O Que Funciona",
    metaDescription: "Descubra que tipo de conteúdo funciona para indústrias B2B. Formatos, frequência e exemplos que geram leads.",
    h1: "Marketing de Conteúdo para Indústrias: O Que Realmente Funciona",
    category: "Marketing",
    cluster: "marketing",
    isPillar: false,
    internalLinks: ["marketing-digital-industrias", "seo-industrias", "google-ads-industrias-b2b", "funil-vendas-industrial"],
    date: "",
    published: false,
    content: "",
  },
  {
    slug: "google-ads-industrias-b2b",
    titleTag: "Google Ads para Indústrias B2B: Guia Prático [2026]",
    metaDescription: "Como usar Google Ads para gerar leads industriais B2B. Campanhas, palavras-chave e orçamento para indústrias.",
    h1: "Google Ads para Indústrias B2B: Guia Prático",
    category: "Marketing",
    cluster: "marketing",
    isPillar: false,
    internalLinks: ["marketing-digital-industrias", "gerar-leads-industrias", "landing-pages-b2b", "metricas-gestao-comercial-industria"],
    date: "",
    published: false,
    content: "",
  },
  {
    slug: "landing-pages-b2b",
    titleTag: "Landing Pages B2B: Como Criar Páginas Que Convertem",
    metaDescription: "Checklist completo para criar landing pages B2B que convertem. Estrutura, copy, CTA e exemplos para indústrias.",
    h1: "Como Criar Landing Pages B2B Que Convertem",
    category: "Marketing",
    cluster: "marketing",
    isPillar: false,
    internalLinks: ["marketing-digital-industrias", "gerar-leads-industrias", "google-ads-industrias-b2b", "seo-industrias"],
    date: "",
    published: false,
    content: "",
  },
  {
    slug: "inbound-vs-outbound-industrial",
    titleTag: "Inbound vs Outbound para Indústrias: Qual Escolher?",
    metaDescription: "Compare inbound e outbound marketing para indústrias B2B. Vantagens, desvantagens e quando usar cada um.",
    h1: "Inbound vs Outbound para o Setor Industrial: Qual Escolher?",
    category: "Marketing",
    cluster: "marketing",
    isPillar: false,
    internalLinks: ["marketing-digital-industrias", "prospeccao-b2b-industrias", "gerar-leads-industrias", "outbound-industrial"],
    date: "",
    published: false,
    content: "",
  },
  {
    slug: "digitalizar-comercial-industria",
    titleTag: "Como Digitalizar o Comercial de uma Indústria B2B",
    metaDescription: "Passo a passo para digitalizar o setor comercial da sua indústria. Ferramentas, processos e mudança de cultura.",
    h1: "Como Digitalizar o Comercial de uma Indústria",
    category: "Marketing",
    cluster: "marketing",
    isPillar: false,
    internalLinks: ["marketing-digital-industrias", "inbound-vs-outbound-industrial", "crm-ferramentas-industrias", "funil-vendas-industrial"],
    date: "",
    published: false,
    content: "",
  },

  // ═══════════════════════════════════════════════════════════════════
  // PILAR 4: CRM e Ferramentas Comerciais
  // ═══════════════════════════════════════════════════════════════════
  {
    slug: "crm-ferramentas-industrias",
    titleTag: "CRM para Indústrias: Qual Escolher e Como Implementar",
    metaDescription: "Guia completo de CRM para indústrias B2B. Comparativo de ferramentas, implementação e automação comercial.",
    h1: "CRM para Indústrias: Qual Escolher e Como Implementar",
    category: "CRM e Ferramentas",
    cluster: "crm",
    isPillar: true,
    internalLinks: ["comparativo-crm-industrias", "implementar-crm-industria", "automacao-comercial-industrias", "integrar-crm-marketing-industria", "inside-sales-industrias", "ferramentas-prospeccao-b2b", "prospeccao-b2b-industrias", "metricas-gestao-comercial-industria"],
    date: "2026-03-26",
    updated: "2026-12-27",
    published: true,
    content: `A Metalcorte não existe. Inventei essa indústria para mostrar, com começo, meio e fim, o que muda quando uma fábrica passa a usar um CRM. Nomes e números são ilustrativos, mas você talvez reconheça alguém.

A Metalcorte fabrica peças usinadas sob encomenda. Fatura R$ 8 milhões por ano, tem 45 funcionários e dois vendedores. O Seu Carlos fundou a empresa há 18 anos e tem clientes que estão com ele desde o começo.

O Ricardo, vendedor mais antigo, guarda tudo na cabeça: quem pediu orçamento na semana passada, quem espera aprovação, quem compra todo trimestre. Quando o Seu Carlos pergunta "como estão as vendas?", ele responde "estão andando".

## O mês em que tudo desandou

Em março, o Ricardo ficou doente e passou 15 dias fora. O telefone dele tocava, e ninguém sabia quem era. Um cliente estava prestes a fechar um pedido de R$ 280 mil e mandou um email, que ficou nove dias sem resposta. Quando o Ricardo voltou, o cliente já tinha comprado de outro.

O Seu Carlos quis saber onde estava o controle das negociações. Havia uma planilha de 2019 e o WhatsApp do Ricardo.

O que mais incomodou foi pensar em quantos pedidos tinham ido embora do mesmo jeito, sem ninguém perceber.

## A planilha que virou CRM (e não funcionou)

O Seu Carlos montou uma planilha nova, com empresa, contato, valor, etapa e próximo passo. O Ricardo preencheu por duas semanas. O outro vendedor, por três dias.

A planilha não avisa que hoje é dia de ligar para alguém, nem mostra que um orçamento está parado há 20 dias. Quem já passa o dia entre ligação, visita e proposta esquece de abrir.

Para poucas oportunidades, ela resolve. Com dois vendedores e mais de 40 negociações abertas, os retornos começaram a passar em branco.

## O que é um CRM, afinal

CRM é a sigla em inglês para gestão do relacionamento com o cliente. Na prática, é o programa em que você registra cada oportunidade de venda e acompanha até o pedido.

| | Planilha | CRM |
|---|---|---|
| Lembrar do retorno | Depende da memória do vendedor | Avisa no dia |
| Histórico do cliente | Só o que alguém digitou | Emails, ligações e propostas em um lugar |
| Orçamentos parados | Alguém precisa procurar | Aparecem na tela |
| Vendedor de férias | Ninguém sabe o que ficou aberto | Outro abre a ficha e continua |

Se você está [montando o funil de vendas](/blog/funil-vendas-industrial), é no CRM que ele funciona no dia a dia.

## A escolha da Metalcorte

O Seu Carlos pesquisou HubSpot, Pipedrive, RD Station, Ploomes, Salesforce e Bitrix. Quase contratou o que tinha mais recursos, até perceber que usaria uma parte mínima. Ele decidiu por quatro critérios:

**Tamanho da operação.** Dois vendedores precisam de algo simples. Recurso que ninguém usa só encarece a mensalidade.

**Facilidade de uso.** O Ricardo tem 52 anos e não gosta de programa novo. Se desse mais trabalho que o caderno, ele voltaria para o WhatsApp na primeira semana.

**Integrações.** O CRM precisava funcionar com o email e o WhatsApp, e aceitar depois as [ferramentas de prospecção](/blog/ferramentas-prospeccao-b2b).

**Custo total.** Além da mensalidade, entram na conta a configuração, o treinamento e a passagem dos dados. Um CRM grátis que leva três meses para ficar pronto pode sair mais caro que um pago.

## A implementação que funciona (e a que não funciona)

A Metalcorte escolheu o Pipedrive, por ser visual e simples. Para outra indústria, a resposta poderia ser diferente. Compare os planos e os preços atuais antes de decidir.

### O que costuma dar errado

A empresa assina a ferramenta, convida os vendedores e diz "comecem a usar". Cada um registra de um jeito. Em dois meses, ninguém confia no que está ali.

### O que a Metalcorte fez

**Definiu as etapas.** Usou as que já existiam na rotina: prospecção, qualificação, reunião técnica, proposta, negociação e fechamento. Cada uma ganhou um critério de entrada, como explica o guia do [funil de vendas industrial](/blog/funil-vendas-industrial).

**Pediu só cinco campos.** Empresa, contato, valor estimado, próximo passo e data do próximo passo. Oportunidade sem data ficava marcada em vermelho.

**Treinou com casos de verdade.** Alguém sentou com o Ricardo e cadastrou dez negociações dele. "A Ferramentaria São Paulo está em que etapa? Qual o valor? Quando você liga de novo?" Em uma hora, ele tinha entendido.

**Marcou uma reunião fixa.** Toda segunda, 30 minutos, o Seu Carlos e os dois vendedores abrem o CRM e passam pelas oportunidades paradas. Quem não atualizou precisa explicar na frente dos outros.

## Três meses depois

Em junho, a tela da Metalcorte mostrava 47 oportunidades abertas, que somavam R$ 2,1 milhões. Doze estavam em proposta ou negociação.

O Seu Carlos parou de perguntar como estavam as vendas. Toda segunda, ele vê o que pode fechar nos próximos 60 dias e o que está parado.

Em julho, o Ricardo tirou férias. O outro vendedor abriu as fichas, leu o histórico e continuou as conversas de onde estavam.

## O CRM como base para escalar

O programa não vende por ninguém. Ele guarda a informação de que as próximas melhorias dependem:

- [Vender à distância, por telefone e vídeo](/blog/inside-sales-industrias)
- [Acompanhar os indicadores comerciais](/blog/metricas-gestao-comercial-industria)
- [Automatizar tarefas repetidas](/blog/automacao-comercial-industrias)
- [Ligar o marketing às vendas](/blog/integrar-crm-marketing-industria)

## E se a sua indústria é a Metalcorte de março?

Faça um teste: se o seu principal vendedor ficasse 15 dias sem telefone a partir de amanhã, quem saberia dizer quais orçamentos estão abertos?

Se a resposta for ninguém, comece pequeno. Liste as negociações atuais, defina as etapas, cadastre tudo em um CRM simples e marque a reunião de segunda. As primeiras quatro semanas exigem insistência, até virar hábito.

Se faltam oportunidades para cadastrar, o passo anterior é a [prospecção B2B](/blog/prospeccao-b2b-industrias).

---

*Reconheceu a sua fábrica na Metalcorte? [Agende um diagnóstico gratuito](/#formulario). Eu olho com você quais orçamentos estão sem acompanhamento.*`,
  },
  {
    slug: "comparativo-crm-industrias",
    titleTag: "Comparativo de CRMs para Indústrias Brasileiras [2026]",
    metaDescription: "Compare os melhores CRMs para indústrias B2B no Brasil. HubSpot, Pipedrive, RD Station CRM e mais.",
    h1: "Comparativo de CRMs para Indústrias Brasileiras",
    category: "CRM e Ferramentas",
    cluster: "crm",
    isPillar: false,
    internalLinks: ["crm-ferramentas-industrias", "implementar-crm-industria", "automacao-comercial-industrias", "metricas-gestao-comercial-industria"],
    date: "",
    published: false,
    content: "",
  },
  {
    slug: "implementar-crm-industria",
    titleTag: "Como Implementar um CRM na Indústria Sem Travar a Equipe",
    metaDescription: "Passo a passo para implementar CRM na indústria B2B. Migração, treinamento e adoção sem perder produtividade.",
    h1: "Como Implementar um CRM na Indústria Sem Travar a Equipe",
    category: "CRM e Ferramentas",
    cluster: "crm",
    isPillar: false,
    internalLinks: ["crm-ferramentas-industrias", "comparativo-crm-industrias", "automacao-comercial-industrias", "inside-sales-industrias"],
    date: "",
    published: false,
    content: "",
  },
  {
    slug: "automacao-comercial-industrias",
    titleTag: "Automação Comercial para Indústrias: Ferramentas e Processos",
    metaDescription: "Como automatizar o processo comercial da sua indústria B2B. Ferramentas, workflows e integrações práticas.",
    h1: "Automação Comercial para Indústrias: Ferramentas e Processos",
    category: "CRM e Ferramentas",
    cluster: "crm",
    isPillar: false,
    internalLinks: ["crm-ferramentas-industrias", "comparativo-crm-industrias", "implementar-crm-industria", "cadencia-prospeccao-b2b"],
    date: "",
    published: false,
    content: "",
  },
  {
    slug: "integrar-crm-marketing-industria",
    titleTag: "Como Integrar CRM com Marketing para Indústrias B2B",
    metaDescription: "Integre seu CRM com ferramentas de marketing para unificar dados e acelerar vendas na indústria B2B.",
    h1: "Como Integrar CRM com Marketing para Indústrias",
    category: "CRM e Ferramentas",
    cluster: "crm",
    isPillar: false,
    internalLinks: ["crm-ferramentas-industrias", "automacao-comercial-industrias", "marketing-digital-industrias", "gerar-leads-industrias"],
    date: "",
    published: false,
    content: "",
  },
  {
    slug: "inside-sales-industrias",
    titleTag: "Inside Sales para Indústrias: Como Montar a Operação",
    metaDescription: "Monte uma operação de inside sales para sua indústria B2B. Estrutura, ferramentas, métricas e rotina diária.",
    h1: "Inside Sales para Indústrias: Como Montar a Operação do Zero",
    category: "CRM e Ferramentas",
    cluster: "crm",
    isPillar: false,
    internalLinks: ["crm-ferramentas-industrias", "automacao-comercial-industrias", "outbound-industrial", "prospeccao-b2b-industrias"],
    date: "",
    published: false,
    content: "",
  },
  {
    slug: "ferramentas-prospeccao-b2b",
    titleTag: "Ferramentas de Prospecção B2B para o Mercado Industrial",
    metaDescription: "As melhores ferramentas de prospecção B2B para indústrias. Apollo, LinkedIn Sales Navigator, Lemlist e mais.",
    h1: "Ferramentas de Prospecção B2B para o Mercado Industrial",
    category: "CRM e Ferramentas",
    cluster: "crm",
    isPillar: false,
    internalLinks: ["crm-ferramentas-industrias", "automacao-comercial-industrias", "inside-sales-industrias", "linkedin-vendas-industria"],
    date: "",
    published: false,
    content: "",
  },

  // ═══════════════════════════════════════════════════════════════════
  // PILAR 5: Métricas e Gestão Comercial
  // ═══════════════════════════════════════════════════════════════════
  {
    slug: "metricas-gestao-comercial-industria",
    titleTag: "Indicadores Comerciais para Indústrias B2B [2026]",
    metaDescription: "Os indicadores comerciais que toda indústria B2B deve acompanhar. KPIs, dashboard e metas com exemplos.",
    h1: "Indicadores Comerciais Que Toda Indústria Deve Acompanhar",
    category: "Métricas",
    cluster: "metricas",
    isPillar: true,
    internalLinks: ["roi-marketing-b2b-industrial", "dashboard-comercial-industrias", "previsao-receita-pipeline-industrial", "taxa-conversao-b2b-benchmarks", "diagnosticar-gargalos-funil", "prospeccao-b2b-industrias", "funil-vendas-industrial", "crm-ferramentas-industrias"],
    date: "2026-03-26",
    updated: "2026-12-27",
    published: true,
    content: `O faturamento do mês é o número que todo dono de indústria acompanha. Quando ele cai, porém, a causa já tem semanas: a proposta que ninguém retomou, a prospecção que parou, o cliente que esfriou.

Os indicadores comerciais mostram isso antes. Este artigo monta um painel em seis blocos, do dinheiro que está em aberto aos motivos das vendas perdidas, e termina com os cinco números para quem hoje não mede nada.

## Bloco 1: O pipeline (o quanto pode virar venda)

Pipeline é o conjunto das oportunidades abertas no seu [funil de vendas](/blog/funil-vendas-industrial). Some o valor de todas e você tem o total bruto.

Como nem tudo fecha, vale calcular também o total ponderado: cada etapa recebe uma chance de virar pedido. As porcentagens abaixo são um exemplo; use as do seu histórico assim que tiver.

| Etapa | Chance de fechar |
|---|---|
| Prospecção | 10% |
| Qualificação | 25% |
| Reunião técnica | 40% |
| Proposta enviada | 60% |
| Negociação | 80% |

Com R$ 500 mil em propostas enviadas, essa etapa vale R$ 300 mil na conta ponderada. Some as etapas e você tem uma previsão.

Se a meta é R$ 400 mil e a previsão está em R$ 250 mil, dá para saber no começo do mês que vai faltar, com tempo para retomar propostas e abrir conversas novas.

**Sinal de alerta:** total bruto menor que o dobro da meta. Para vender R$ 400 mil, procure ter pelo menos R$ 800 mil em aberto. Se você fecha menos de metade do que orça, precisa de mais.

## Bloco 2: As taxas de conversão (onde o funil trava)

A cada passagem de etapa, uma parte das oportunidades fica pelo caminho. Meça quatro pontos:

- **Da prospecção para a qualificação:** das empresas procuradas, quantas aceitaram conversar?
- **Da qualificação para a reunião:** das que conversaram, quantas marcaram a reunião técnica?
- **Da reunião para a proposta:** das reuniões feitas, quantas geraram orçamento?
- **Da proposta para o pedido:** dos orçamentos enviados, quantos fecharam?

O ponto em que a taxa cai diz onde mexer:

**Pouca gente responde (menos de 5%).** Reveja a mensagem e a lista. Ou o email serve para qualquer empresa, ou a empresa não tem motivo para comprar de você. O guia de [prospecção B2B](/blog/prospeccao-b2b-industrias) ajuda nos dois casos.

**A reunião não vira proposta.** Acompanhe uma visita. É comum o vendedor apresentar o catálogo inteiro e sair sem saber o que o cliente precisa.

**A proposta não vira pedido (menos de 20%).** Confira três coisas: se o orçamento foi para quem podia comprar, se alguém voltou a falar depois e como o seu preço ficou perto dos concorrentes.

## Bloco 3: A velocidade (quanto tempo leva para fechar)

O ciclo de vendas é o tempo médio entre o primeiro contato e o pedido. Ele muda muito com o valor: uma peça usinada sob encomenda pode fechar em um mês, e uma linha de produção pode passar de seis.

**Ciclo médio.** Compare com os meses anteriores. Se está aumentando, veja se a proposta está demorando a sair ou se o cliente passou a exigir mais aprovações.

**Tempo em cada etapa.** Se as oportunidades ficam 25 dias em "proposta enviada", pegue a lista e pergunte quando foi a última conversa com cada cliente.

**Oportunidades paradas.** São as que não tiveram contato nos últimos 15 dias. De todos os indicadores, é o que vira ação mais rápido: abra a lista e comece a ligar. Um bom [CRM](/blog/crm-ferramentas-industrias) mostra isso sozinho.

## Bloco 4: A atividade (o esforço que gera resultado)

Estes números o time controla. Se eles caem hoje, a venda sente daqui a dois ou três meses.

**Empresas procuradas por semana.** Se ninguém sabe responder, comece por aqui.

**Reuniões feitas por semana.** Quem procura 50 empresas e consegue uma reunião precisa rever a abordagem.

**Propostas enviadas por semana.** Muita reunião e pouca proposta indica visita sem próximo passo ou orçamento preso na engenharia.

**Retornos feitos.** Das oportunidades abertas, quantas receberam contato nesta semana? Procure chegar perto de todas, e não deixe passar mais de cinco dias úteis sem falar com quem está com proposta na mão.

Explique ao time para que servem esses números. O vendedor precisa ver que eles ajudam a conseguir apoio, como um orçamento mais rápido ou uma visita com o técnico. Se só aparecem na hora da bronca, ele preenche qualquer coisa.

## Bloco 5: O resultado (o que já aconteceu)

**Faturamento do mês.** O que fechou.

**Valor médio por venda.** Se está caindo, veja se o desconto aumentou ou se mudou o tipo de cliente.

**Custo para trazer um cliente (CAC).** Some o que gastou em vendas e marketing e divida pelo número de clientes novos. Compare com a margem que cada um deixa.

**Propostas que viraram venda.** Anote também o motivo das que não viraram. É o assunto do próximo bloco.

## Bloco 6: O diagnóstico (por que estamos perdendo)

Registre no [CRM](/blog/crm-ferramentas-industrias) o motivo de cada venda perdida. Depois de uns três meses, os repetidos aparecem:

- **"Preço alto":** você está orçando para quem só compra pelo menor preço, ou a proposta não explica a diferença?
- **"Cliente não respondeu":** quantas vezes alguém voltou a falar com ele?
- **"Fechou com concorrente":** com qual, e o que ele ofereceu?

Sem essa anotação, é fácil gastar o treinamento no lugar errado, como ensinar o time a ligar melhor quando as vendas se perdem depois do orçamento.

## Frequência: quando olhar cada número

| Quando | Quem | O que olhar |
|---|---|---|
| Todo dia | Vendedor | Retornos do dia e oportunidades paradas |
| Toda segunda, 30 minutos | Time comercial | Total em aberto, passagem entre etapas, atividade da semana |
| Todo mês | Diretoria | Faturamento, custo por cliente, valor médio, motivos de perda |
| A cada três meses | Diretoria e comercial | Metas, tempo até fechar, perfil de cliente e resultado do [marketing](/blog/marketing-digital-industrias) |

A reunião de segunda é a que mais faz falta. Quando ela cai duas semanas seguidas, o CRM começa a ficar desatualizado.

## O dashboard mínimo viável

Se você não mede nada hoje, comece com cinco números:

1. **Total em aberto, em reais**
2. **Número de oportunidades abertas**
3. **Oportunidades paradas há mais de 15 dias**
4. **Propostas enviadas na semana**
5. **Propostas que viraram venda no mês**

A maioria dos [CRMs](/blog/crm-ferramentas-industrias) monta esse painel sozinha, desde que o time registre as oportunidades.

## O que fazer com os números

Termine cada reunião com uma ação e um responsável. Se há pouco em aberto, reserve mais horas de [prospecção](/blog/prospeccao-b2b-industrias) na semana. Se uma etapa travou, escolham três casos e descubram o motivo. Se há propostas paradas, liguem no mesmo dia.

Na segunda seguinte, a primeira pergunta é o que aconteceu com a ação da semana anterior.

---

*Quer montar o painel comercial da sua indústria? Eu configuro no CRM e treino a equipe para usar. [Agende o diagnóstico gratuito.](/#formulario)*`,
  },
  {
    slug: "roi-marketing-b2b-industrial",
    titleTag: "Como Medir o ROI do Marketing B2B Industrial",
    metaDescription: "Aprenda a calcular o ROI das suas campanhas de marketing B2B industrial. Fórmulas, ferramentas e benchmarks.",
    h1: "Como Medir o ROI do Marketing B2B Industrial",
    category: "Métricas",
    cluster: "metricas",
    isPillar: false,
    internalLinks: ["metricas-gestao-comercial-industria", "dashboard-comercial-industrias", "google-ads-industrias-b2b", "marketing-digital-industrias"],
    date: "",
    published: false,
    content: "",
  },
  {
    slug: "dashboard-comercial-industrias",
    titleTag: "Dashboard Comercial para Indústrias: O Que Monitorar",
    metaDescription: "Monte um dashboard comercial para sua indústria B2B. Métricas essenciais, ferramentas e modelos prontos.",
    h1: "Dashboard Comercial para Indústrias: O Que Monitorar",
    category: "Métricas",
    cluster: "metricas",
    isPillar: false,
    internalLinks: ["metricas-gestao-comercial-industria", "roi-marketing-b2b-industrial", "previsao-receita-pipeline-industrial", "crm-ferramentas-industrias"],
    date: "",
    published: false,
    content: "",
  },
  {
    slug: "previsao-receita-pipeline-industrial",
    titleTag: "Como Prever Receita com Pipeline de Vendas Industrial",
    metaDescription: "Técnicas de previsão de receita usando pipeline de vendas B2B. Modelos, probabilidades e ferramentas para indústrias.",
    h1: "Como Prever Receita com Pipeline de Vendas Industrial",
    category: "Métricas",
    cluster: "metricas",
    isPillar: false,
    internalLinks: ["metricas-gestao-comercial-industria", "dashboard-comercial-industrias", "taxa-conversao-b2b-benchmarks", "funil-vendas-industrial"],
    date: "",
    published: false,
    content: "",
  },
  {
    slug: "taxa-conversao-b2b-benchmarks",
    titleTag: "Taxa de Conversão B2B: Benchmarks para Indústrias [2026]",
    metaDescription: "Benchmarks de taxa de conversão B2B para indústrias. Compare seus números com o mercado e identifique melhorias.",
    h1: "Taxa de Conversão B2B: Benchmarks para Indústrias",
    category: "Métricas",
    cluster: "metricas",
    isPillar: false,
    internalLinks: ["metricas-gestao-comercial-industria", "previsao-receita-pipeline-industrial", "taxa-conversao-propostas-industriais", "encurtar-ciclo-vendas-industrial"],
    date: "",
    published: false,
    content: "",
  },
  {
    slug: "diagnosticar-gargalos-funil",
    titleTag: "Como Diagnosticar Gargalos no Funil de Vendas Industrial",
    metaDescription: "Identifique onde seu funil de vendas industrial está travando. Diagnóstico prático com dados e soluções.",
    h1: "Como Diagnosticar Gargalos no Funil Industrial",
    category: "Métricas",
    cluster: "metricas",
    isPillar: false,
    internalLinks: ["metricas-gestao-comercial-industria", "taxa-conversao-b2b-benchmarks", "etapas-funil-vendas-b2b", "funil-vendas-industrial"],
    date: "",
    published: false,
    content: "",
  },

  // ═══════════════════════════════════════════════════════════════════
  // PILAR 6: Equipe Comercial Industrial
  // ═══════════════════════════════════════════════════════════════════
  {
    slug: "equipe-comercial-industria",
    titleTag: "Como Estruturar a Equipe Comercial de uma Indústria B2B",
    metaDescription: "Guia para montar e estruturar a equipe comercial da sua indústria. Cargos, treinamento e gestão de vendedores.",
    h1: "Como Estruturar a Equipe Comercial de uma Indústria",
    category: "Equipe Comercial",
    cluster: "equipe",
    isPillar: true,
    internalLinks: ["treinar-equipe-venda-consultiva", "vendedor-interno-vs-externo", "montar-time-vendas-industria", "comissionamento-vendedores-industriais", "cultura-vendas-industria", "prospeccao-b2b-industrias", "metricas-gestao-comercial-industria"],
    date: "2026-03-26",
    updated: "2026-12-27",
    published: true,
    content: `Contratar mais um ou organizar quem já está? Representante ou vendedor da casa? Quanto pagar de comissão? Juntei aqui as dúvidas mais comuns de quem precisa estruturar a equipe comercial de uma indústria, com uma resposta direta para cada uma.

## "Tenho só um vendedor. É hora de contratar o segundo?"

Depende de quanto trabalho ele já consegue tocar bem.

Se o seu vendedor faz [prospecção](/blog/prospeccao-b2b-industrias) toda semana, retoma os orçamentos em dia e mesmo assim não consegue atender todo mundo que pede cotação, contrate.

Se ele tem poucos orçamentos abertos e vive ocupado, descubra primeiro onde vai o tempo dele. Veja se existe rotina de prospecção, se o [CRM](/blog/crm-ferramentas-industrias) está atualizado e se ele sabe quantas oportunidades precisa abrir por semana para bater a meta. Sem isso, o segundo vendedor vai se perder no mesmo ponto.

## "Devo contratar vendedor interno ou representante externo?"

**Representante externo.** Já conhece o mercado e chega com carteira. Em troca, costuma vender para várias fábricas, e a sua é uma delas. Se a comissão do concorrente for melhor, é provável que ele ofereça o outro primeiro. Ele também trabalha do jeito dele, e nem sempre aceita registrar as visitas no seu CRM. Quando vai embora, muitas vezes leva o cliente.

**Vendedor interno (CLT ou PJ dedicado).** Tem custo fixo, precisa de treinamento e leva meses para vender bem. Mas segue o processo da empresa, registra as conversas no [CRM](/blog/crm-ferramentas-industrias) e deixa o relacionamento com o cliente dentro de casa.

Para a maioria das indústrias pequenas, eu começaria pelo vendedor interno, que prospecta e vende por telefone, email e vídeo. Quando uma região tiver volume para isso, entra um representante, já com as regras combinadas: o que ele registra, em quanto tempo e quem é o dono da conta.

## "Meu vendedor é bom tecnicamente, mas não prospecta. O que faço?"

É o vendedor que conhece o produto de ponta a ponta, faz uma boa visita técnica e espera o telefone tocar. Prospectar é outro trabalho, e ele dificilmente vai começar por conta própria. Você tem três caminhos:

**Separar as funções.** Uma pessoa abre a conversa e marca a reunião; o técnico entra quando já existe interesse. Só compensa se houver volume para ocupar essa pessoa.

**Reservar um horário fixo.** Duas horas pela manhã, só para prospecção, com a lista pronta, o roteiro à mão e os [números da semana](/blog/metricas-gestao-comercial-industria) anotados. O vendedor técnico aprende, desde que o bloco não seja o primeiro a cair quando aparece uma urgência.

**Contratar a prospecção fora.** Outra empresa marca as reuniões e o seu vendedor cuida da venda. Combine antes o que conta como reunião boa, para não pagar por conversa com quem nunca compraria.

## "Quanto pagar de comissão?"

Não existe um número que sirva para toda indústria. Estes critérios ajudam a chegar no seu:

**Combine fixo e variável.** Com 100% de comissão, o vendedor novo passa os primeiros meses sem receber, porque a venda industrial demora, e desiste antes de fechar. Com 100% de fixo, vender mais ou menos dá na mesma para ele.

**Quanto mais longa a venda, maior o fixo.** Um ponto de partida para ajustar à sua realidade:

| Tempo até fechar | Fixo | Variável |
|---|---|---|
| Até 30 dias | 40% | 60% |
| De 30 a 90 dias | 60% | 40% |
| Mais de 90 dias | 70% | 30% |

**Pague sobre a margem.** Se ele dá 15% de desconto para fechar, a comissão precisa sentir. Quando ela sai sobre o faturamento, o desconto fica por conta da fábrica.

**Pague mais acima da meta.** Uma comissão maior sobre o que passar dos 100% dá motivo para o vendedor continuar depois que o mês já está ganho.

## "Contratei e não deu certo. O que fiz de errado?"

Vale conferir três pontos:

**1. A contratação foi pela carteira.** Quase toda indústria procura o vendedor que "já tem clientes no setor". Só que carteira acaba. Às vezes, alguém de outro ramo, acostumado a prospectar toda semana, vende mais que o veterano que vive de indicação.

**2. Ele não teve treinamento.** Ouviu "faz como o Ricardo faz" e foi para a rua sem roteiro, sem meta clara e sem conhecer direito o produto. Três meses depois, pediu as contas.

**3. Ninguém olhou os números cedo.** Com 60 dias, mesmo sem venda fechada, já dá para saber como ele está indo. Olhe as [métricas de atividade](/blog/metricas-gestao-comercial-industria): empresas procuradas, reuniões marcadas, propostas enviadas. Se os números são baixos, falta rotina. Se são altos e nada avança, acompanhe uma visita e ouça como ele conduz a conversa.

## "Como faço meu time vender mais sem contratar?"

**Feche mais do que já foi orçado.** Se o vendedor fecha 20% das propostas e passa a fechar 30%, vende 50% a mais sem procurar uma empresa nova. O caminho é orçar só para quem tem chance de comprar e retomar cada proposta na data combinada.

**Venda mais para quem já está comprando.** "Você está levando a linha de usinagem. Quer incluir a manutenção preventiva?" Parte dos clientes vai aceitar, e o custo de oferecer é uma pergunta.

**Encurte a espera.** Se a proposta leva duas semanas para sair, o comprador já recebeu a dos outros. Orçamento rápido e retorno a cada 3 a 5 dias úteis liberam o vendedor para o próximo negócio mais cedo.

## "Preciso de um gerente comercial?"

Com até três vendedores e você participando das decisões, ainda não. Você já faz esse papel, e um [CRM](/blog/crm-ferramentas-industrias) em dia com uma reunião por semana mostra o que precisa.

Com quatro ou mais, e sem tempo para acompanhar o time, sim. Pense duas vezes antes de promover o seu melhor vendedor: ele pode não gostar de ensinar, e você perde as vendas dele. Procure alguém que saiba ler os [números](/blog/metricas-gestao-comercial-industria), tenha paciência para treinar e cobre sem rodeio.

## "O time comercial não tem cultura de vendas. Como mudo isso?"

Em muita fábrica, a produção é o orgulho da casa e o comercial é o setor que "só atrapalha o planejamento". Isso muda com hábito, aos poucos.

**Mostre os números para a empresa.** Quando a produção vê quanto há em orçamento aberto, entende por que o vendedor insiste em saber o prazo.

**Comemore o pedido.** Fechou um cliente novo? Avise a fábrica inteira. Quem usinou a peça também quer saber para onde ela vai.

**Mantenha a rotina.** A reunião de segunda acontece toda segunda, com a mesma pauta. A meta é conhecida por todos, e a cobrança vale para todo mundo.

## O problema é gente ou é processo?

Antes de trocar alguém, olhe os últimos vendedores que passaram por aí. Se três pessoas diferentes travaram no mesmo ponto, trocar a quarta não vai resolver.

Comece pelo [funil de vendas](/blog/funil-vendas-industrial), registre as oportunidades no [CRM](/blog/crm-ferramentas-industrias), monte a [cadência de prospecção B2B](/blog/prospeccao-b2b-industrias) e acompanhe os [indicadores](/blog/metricas-gestao-comercial-industria) por alguns meses. Aí fica mais fácil saber quem precisa de treinamento e quem está no lugar errado.

---

*Quer organizar a equipe comercial da sua fábrica? [Agende o diagnóstico gratuito](/#formulario). São 45 minutos comigo, Hugo Matias.*`,
  },
  {
    slug: "treinar-equipe-venda-consultiva",
    titleTag: "Como Treinar Equipe Comercial para Venda Consultiva",
    metaDescription: "Treine sua equipe comercial industrial para venda consultiva. Metodologia, role play e acompanhamento.",
    h1: "Como Treinar Equipe Comercial para Venda Consultiva",
    category: "Equipe Comercial",
    cluster: "equipe",
    isPillar: false,
    internalLinks: ["equipe-comercial-industria", "venda-consultiva-industrias", "vendedor-interno-vs-externo", "montar-time-vendas-industria"],
    date: "",
    published: false,
    content: "",
  },
  {
    slug: "vendedor-interno-vs-externo",
    titleTag: "Vendedor Interno vs Externo na Indústria: Qual Escolher?",
    metaDescription: "Compare vendedor interno e externo para indústrias B2B. Custos, produtividade e quando usar cada modelo.",
    h1: "Vendedor Interno vs Externo na Indústria: Qual Escolher?",
    category: "Equipe Comercial",
    cluster: "equipe",
    isPillar: false,
    internalLinks: ["equipe-comercial-industria", "treinar-equipe-venda-consultiva", "inside-sales-industrias", "montar-time-vendas-industria"],
    date: "",
    published: false,
    content: "",
  },
  {
    slug: "montar-time-vendas-industria",
    titleTag: "Como Montar o Primeiro Time de Vendas na Indústria",
    metaDescription: "Passo a passo para montar seu primeiro time de vendas industrial. Perfil, contratação e onboarding.",
    h1: "Como Montar o Primeiro Time de Vendas na Indústria",
    category: "Equipe Comercial",
    cluster: "equipe",
    isPillar: false,
    internalLinks: ["equipe-comercial-industria", "vendedor-interno-vs-externo", "comissionamento-vendedores-industriais", "crm-ferramentas-industrias"],
    date: "",
    published: false,
    content: "",
  },
  {
    slug: "comissionamento-vendedores-industriais",
    titleTag: "Comissionamento para Vendedores Industriais: Modelos e Exemplos",
    metaDescription: "Modelos de comissionamento para vendedores na indústria B2B. Fixo + variável, escalonado e por margem.",
    h1: "Comissionamento para Vendedores Industriais",
    category: "Equipe Comercial",
    cluster: "equipe",
    isPillar: false,
    internalLinks: ["equipe-comercial-industria", "montar-time-vendas-industria", "cultura-vendas-industria", "metricas-gestao-comercial-industria"],
    date: "",
    published: false,
    content: "",
  },
  {
    slug: "cultura-vendas-industria",
    titleTag: "Cultura de Vendas na Indústria: Como Criar",
    metaDescription: "Como criar uma cultura de vendas na sua indústria B2B. Mentalidade, rituais e gestão para resultados consistentes.",
    h1: "Cultura de Vendas na Indústria: Como Criar",
    category: "Equipe Comercial",
    cluster: "equipe",
    isPillar: false,
    internalLinks: ["equipe-comercial-industria", "treinar-equipe-venda-consultiva", "comissionamento-vendedores-industriais", "metricas-gestao-comercial-industria"],
    date: "",
    published: false,
    content: "",
  },

  // ═══════════════════════════════════════════════════════════════════
  // PILAR 7: Cases e Decisão
  // ═══════════════════════════════════════════════════════════════════
  {
    slug: "consultoria-vendas-industria",
    titleTag: "Consultoria de Vendas para Indústrias: Vale a Pena?",
    metaDescription: "Descubra se contratar uma consultoria de vendas vale a pena para sua indústria B2B. Custos, resultados e critérios.",
    h1: "Consultoria de Vendas para Indústrias: Vale a Pena?",
    category: "Cases e Decisão",
    cluster: "cases",
    isPillar: true,
    internalLinks: ["custo-terceirizar-prospeccao", "consultoria-vs-contratar-vendedor", "sinais-comercial-travado", "escolher-consultoria-vendas-b2b", "case-0-a-20-clientes-outbound", "industrias-perdem-vendas-sem-processo", "prospeccao-b2b-industrias", "equipe-comercial-industria"],
    date: "2026-03-26",
    updated: "2026-12-27",
    published: true,
    content: `Eu vendo consultoria comercial para indústrias, então leia este artigo sabendo disso. Mesmo assim, há casos em que eu não contrataria, e eles estão aqui também.

Comece pelo diagnóstico abaixo. Conte quantos sinais aparecem na sua empresa.

## Diagnóstico: 8 sinais de que o comercial da sua indústria precisa de ajuda externa

**1. Você depende de 1 ou 2 pessoas para vender.**
Se o vendedor principal sair amanhã, quanto do faturamento vai com ele?

**2. Ninguém sabe o que está em aberto.**
Você pergunta quantos orçamentos estão esperando resposta e cada um dá um número. Falta um [funil de vendas](/blog/funil-vendas-industrial).

**3. Ninguém prospecta.**
Os clientes chegam por indicação ou feira. Na semana em que não chega ninguém, não há o que fazer, porque não existe rotina de [prospecção ativa](/blog/prospeccao-b2b-industrias).

**4. O CRM é uma planilha abandonada.**
A informação está no WhatsApp do vendedor. Um [CRM em uso](/blog/crm-ferramentas-industrias) deixaria isso na empresa.

**5. Você não sabe quanto custa trazer um cliente.**
Se gasta R$ 50 mil para conquistar um cliente que deixa R$ 30 mil de margem, está pagando para vender. Os [indicadores comerciais](/blog/metricas-gestao-comercial-industria) mostram isso.

**6. Já contratou vendedor e não funcionou.**
Entraram dois ou três, nenhum vendeu, todos saíram. Vale olhar a [estrutura que eles encontraram](/blog/equipe-comercial-industria) antes de abrir outra vaga.

**7. As vendas sobem num trimestre e caem no outro.**
Quando a fábrica enche, a prospecção para. Meses depois, a carteira esvazia.

**8. O dono faz tudo.**
Vende, negocia, cuida da produção e do financeiro. O orçamento espera a noite para sair.

**Contagem:**
- **6 a 8 sinais:** a ajuda externa faz sentido agora.
- **3 a 5 sinais:** tente resolver um ou dois por conta própria primeiro. Se não andar em alguns meses, procure ajuda.
- **0 a 2 sinais:** você provavelmente não precisa de consultoria. Ajuste o ponto que apareceu.

## O que uma consultoria de vendas faz (de verdade)

Palestra motivacional não conta, nem alguém que vende no lugar do seu time. O trabalho tem quatro partes:

**Entender como a venda acontece hoje.** Conversar com os vendedores, ler propostas, acompanhar ligações e descobrir onde os orçamentos param.

**Montar o processo.** Definir que empresas procurar, a sequência de contatos, as etapas do funil, as perguntas de qualificação e quem faz o quê.

**Colocar para funcionar.** Configurar o CRM, treinar os vendedores e corrigir o que não deu certo nas primeiras semanas. É aqui que um relatório de 80 páginas não ajuda.

**Acompanhar os números.** Olhar os [indicadores](/blog/metricas-gestao-comercial-industria) toda semana com o time, até a rotina seguir sem ajuda.

## Consultoria vs. contratar vendedor: a conta real

"Por esse valor, eu contrato um vendedor." A comparação é justa. As faixas abaixo são estimativas e mudam muito com a região, o porte e o escopo; troque pelos seus números.

| | Vendedor | Consultoria |
|---|---|---|
| Custo mensal | R$ 6 mil a R$ 10 mil, com encargos | R$ 5 mil a R$ 15 mil |
| Duração | Permanente | 3 a 6 meses |
| Tempo até vender | 3 a 6 meses para pegar o ritmo | Depende do tempo que a sua venda leva para fechar |
| O que fica se a pessoa sai | O que estiver registrado | O processo, se o time continuar usando |
| Principal risco | Entrar sem processo e sair em seis meses | O time não adotar, e o projeto virar papel |

Se você já tem funil, CRM em dia e mais pedidos do que consegue atender, contrate o vendedor. Se ele vai chegar e perguntar por onde começa, organize a casa primeiro, com consultoria ou sem.

## Quando NÃO contratar consultoria

**Você não pretende mudar nada.** O trabalho mexe em rotina, ferramenta e, às vezes, em função de gente antiga. Se isso está fora de questão, guarde o dinheiro.

**O problema é o produto.** Se quem usa não quer comprar de novo, converse com esses clientes antes de investir em vendas.

**O caixa está apertado.** Além da consultoria, haverá gasto com CRM e ferramentas. Se isso compromete a folha, resolva o caixa antes.

**Você precisa vender na semana que vem.** Arrumar o comercial leva meses. Para esta semana, ligue para quem está com proposta na mão e para os clientes que pararam de comprar.

## Como escolher a consultoria certa

**Pergunte com que indústrias ela já trabalhou.** Vender para fábrica envolve engenharia, amostra e ciclo longo. Peça para contar um projeto, com o que deu errado também.

**Pergunte como foi feito.** "Crescemos 300%" não diz muito. Qual era o ponto de partida? O que mudou na rotina? O resultado continuou depois do fim do projeto?

**Confirme quem vai executar.** Quem configura o CRM? Quem treina o vendedor? A pessoa da reunião de venda é a mesma que vai trabalhar com você?

**Combine os números no início.** Decidam juntos o que será medido e com que frequência vocês vão olhar.

## O que esperar em cada fase

Cada indústria tem o seu tempo, e ninguém sério garante faturamento. O caminho costuma seguir esta ordem:

**Primeiros 30 dias.** As negociações atuais estão no CRM, as etapas estão definidas e a prospecção começou. Você passa a enxergar o que está em aberto.

**Até 60 dias.** Surgem as primeiras reuniões vindas da prospecção. A mensagem e o perfil das empresas são corrigidos com o que se aprendeu.

**Até 90 dias.** A reunião semanal virou hábito. Em vendas de ciclo curto, podem sair os primeiros pedidos; nas longas, as propostas ainda estão em andamento.

**Depois disso.** O time segue a rotina sozinho, e você acompanha pelos números.

## Então, vale a pena?

Volte à sua contagem e some o que os sinais custaram neste ano: o orçamento que ninguém retomou, o vendedor que saiu com a carteira, os meses de fábrica vazia. Compare com o preço da consultoria.

Contratando ou não, dá para começar nesta semana: liste os orçamentos abertos, veja em que etapa do [funil de vendas](/blog/funil-vendas-industrial) cada um está e ligue para os que estão parados.

---

*Quer conferir a sua contagem comigo? [Agende uma conversa gratuita](/#formulario). Se a consultoria não fizer sentido para o seu momento, eu digo.*`,
  },
  {
    slug: "custo-terceirizar-prospeccao",
    titleTag: "Quanto Custa Terceirizar a Prospecção da Sua Indústria?",
    metaDescription: "Valores reais de terceirização de prospecção B2B para indústrias. Compare com custo de equipe interna.",
    h1: "Quanto Custa Terceirizar a Prospecção da Sua Indústria?",
    category: "Cases e Decisão",
    cluster: "cases",
    isPillar: false,
    internalLinks: ["consultoria-vendas-industria", "consultoria-vs-contratar-vendedor", "sinais-comercial-travado", "outbound-industrial"],
    date: "",
    published: false,
    content: "",
  },
  {
    slug: "consultoria-vs-contratar-vendedor",
    titleTag: "Consultoria Comercial vs Contratar Vendedor: O Que Vale Mais?",
    metaDescription: "Compare contratar uma consultoria comercial versus um vendedor CLT para sua indústria. Custos e resultados.",
    h1: "Consultoria Comercial vs Contratar Vendedor: O Que Vale Mais?",
    category: "Cases e Decisão",
    cluster: "cases",
    isPillar: false,
    internalLinks: ["consultoria-vendas-industria", "custo-terceirizar-prospeccao", "montar-time-vendas-industria", "equipe-comercial-industria"],
    date: "",
    published: false,
    content: "",
  },
  {
    slug: "sinais-comercial-travado",
    titleTag: "Sinais de Que o Comercial da Sua Indústria Está Travado",
    metaDescription: "Identifique os sinais de que o setor comercial da sua indústria precisa de ajuda. Diagnóstico rápido com soluções.",
    h1: "Sinais de Que o Comercial da Sua Indústria Está Travado",
    category: "Cases e Decisão",
    cluster: "cases",
    isPillar: false,
    internalLinks: ["consultoria-vendas-industria", "diagnosticar-gargalos-funil", "consultoria-vs-contratar-vendedor", "metricas-gestao-comercial-industria"],
    date: "",
    published: false,
    content: "",
  },
  {
    slug: "escolher-consultoria-vendas-b2b",
    titleTag: "Como Escolher uma Consultoria de Vendas B2B",
    metaDescription: "Critérios para escolher a consultoria de vendas B2B certa para sua indústria. O que avaliar antes de contratar.",
    h1: "Como Escolher uma Consultoria de Vendas B2B",
    category: "Cases e Decisão",
    cluster: "cases",
    isPillar: false,
    internalLinks: ["consultoria-vendas-industria", "consultoria-vs-contratar-vendedor", "custo-terceirizar-prospeccao", "case-0-a-20-clientes-outbound"],
    date: "",
    published: false,
    content: "",
  },
  {
    slug: "case-0-a-20-clientes-outbound",
    titleTag: "Case: Como uma Indústria Saiu de 0 a 20 Clientes com Outbound",
    metaDescription: "Case real de uma indústria B2B que saiu do zero e conquistou 20 clientes com processo de outbound estruturado.",
    h1: "Case: Como uma Indústria Saiu de 0 a 20 Clientes com Outbound",
    category: "Cases e Decisão",
    cluster: "cases",
    isPillar: false,
    internalLinks: ["consultoria-vendas-industria", "outbound-industrial", "prospeccao-b2b-industrias", "escolher-consultoria-vendas-b2b"],
    date: "",
    published: false,
    content: "",
  },
  {
    slug: "industrias-perdem-vendas-sem-processo",
    titleTag: "Por Que Indústrias Perdem Vendas Sem Processo Comercial",
    metaDescription: "Entenda por que indústrias B2B perdem vendas quando não têm processo comercial. Problemas comuns e como resolver.",
    h1: "Por Que Indústrias Perdem Vendas Sem Processo Comercial",
    category: "Cases e Decisão",
    cluster: "cases",
    isPillar: false,
    internalLinks: ["consultoria-vendas-industria", "sinais-comercial-travado", "funil-vendas-industrial", "digitalizar-comercial-industria"],
    date: "",
    published: false,
    content: "",
  },
];

// ─── HELPERS ────────────────────────────────────────────────────────

export const categories = [
  "Prospecção",
  "Funil de Vendas",
  "Marketing",
  "CRM e Ferramentas",
  "Métricas",
  "Equipe Comercial",
  "Cases e Decisão",
] as const;

export type Category = (typeof categories)[number];

export function getPublishedPosts(): BlogPost[] {
  return blogPosts
    .filter((p) => p.published && p.date)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function getPostsByCategory(category: string): BlogPost[] {
  return getPublishedPosts().filter((p) => p.category === category);
}

export function getRelatedPosts(post: BlogPost): BlogPost[] {
  return post.internalLinks
    .map((slug) => blogPosts.find((p) => p.slug === slug))
    .filter((p): p is BlogPost => !!p && p.published);
}

// Artigos planejados já são citados nos textos. Enquanto não são publicados,
// o link levaria a um 404: mantém o texto e ativa o link quando sair.
export function unlinkUnpublished(content: string): string {
  return content.replace(
    /\[([^\]]+)\]\(\/blog\/([^)#?]+)[^)]*\)/g,
    (link, text, slug) => (getPostBySlug(slug)?.published ? link : text),
  );
}

export function getAllSlugs(): string[] {
  return blogPosts.filter((p) => p.published).map((p) => p.slug);
}
