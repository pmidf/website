import { assets } from "@/content/assets";
import type { BannerDestaque, Evento, Iniciativa, Mantenedor } from "@/types";

/**
 * Conteúdo das seções da home.
 *
 * Os componentes de seção são "burros" de propósito: só recebem estes arrays e
 * renderizam. Publicar um novo evento ou trocar um mantenedor não exige tocar
 * em nenhum arquivo .tsx.
 */

/**
 * Slides do carrossel de destaques, logo abaixo do Hero.
 *
 * A ordem é a ordem de exibição, e o primeiro é o que aparece antes de o
 * carrossel começar a girar — quem chega e não espera vê este.
 *
 * ## Como tirar um slide do ar sem apagar
 *
 * `oculto: true` esconde o slide e guarda o conteúdo. É o caso de evento já
 * realizado que volta no ano seguinte: para reativar, atualize título, data,
 * local e link da nova edição e apague a linha `oculto`.
 *
 * Os dados do Summit vieram da própria página do evento no Sympla
 * (09/11/2026 09h às 11/11/2026 13h, Monumental Eventos). Conferir a cada
 * edição: a data e o link são de um evento específico, não de uma série.
 */
const TODOS_OS_BANNERS: BannerDestaque[] = [
  {
    id: "dgpis-2026",
    // Ocultar depois de 15/12/2026.
    titulo: "5º DGPIS 2026: Caminhos para o Impacto",
    descricao:
      "Dia de Gestão de Projetos de Impacto Social: como organizações sociais transformam causa em projeto e projeto em resultado. Um dia de palestras e rodas de conversa, com inscrição prévia.",
    destaque: "15 de dezembro · Instituto Bancorbrás, Brasília/DF",
    ctaLabel: "Saiba mais",
    // A página do evento, e não o Sympla: é lá que estão programação,
    // palestrantes e os botões de inscrição.
    ctaHref: "/eventos/dgpis-2026",
    ctaVariante: "claro",
    // Os dois roxos do hero da página do DGPIS.
    fundo: "bg-[linear-gradient(110deg,#1F0942_0%,#5B2B82_100%)]",
    deco: { src: assets.formas.circuloCiano, classe: "w-[190px] xl:w-[230px]" },
  },
  {
    // Evento do PMI global, fora do Sympla. Dados da página oficial
    // (events.pmi.org), conferidos em 03/12/2026. Logo depois do DGPIS: quando
    // ele sair do ar (15/12), este vira o primeiro slide. O preço promocional
    // vale até 17/01/2027 — depois, tirar a última frase da descrição.
    id: "gss-brasilia-2027",
    titulo: "PMI® Global Summit Series Brasília",
    descricao:
      "A série global de eventos do PMI chega a Brasília: dois dias de palestras principais, sessões simultâneas, área de exposição e networking. Inscrições abertas, com preço promocional até 17 de janeiro.",
    destaque: "28 e 29 de abril de 2027 · Brasília/DF",
    ctaLabel: "Garanta sua vaga",
    ctaHref: "https://events.pmi.org/flow/pmi/gssbrasilia27/landing/page/home",
    ctaExterno: true,
    ctaVariante: "claro",
    // Azul-petróleo dos cards "Online" da página Eventos.
    fundo: "bg-[linear-gradient(110deg,#012029_0%,#00799E_100%)]",
    deco: { src: assets.formas.trianguloLaranja, classe: "w-[190px] xl:w-[230px]" },
  },
  {
    id: "certificacoes",
    titulo: "Nossas certificações",
    descricao:
      "As certificações do PMI são reconhecidas no mundo todo. Elevam sua carreira, ampliam oportunidades e atestam domínio técnico. Conheça cada credencial no portal oficial.",
    destaque: "PMP® CAPM® PMIPMOCP® PMIACP®",
    ctaLabel: "Saiba mais",
    ctaHref: "/certificacoes",
    ctaVariante: "vidro",
    fundo: "bg-[#5B2205]",
    deco: { src: assets.formas.losangosLaranja, classe: "w-[220px] xl:w-[280px]" },
  },
  {
    id: "summit-2026",
    // Edição realizada. Guardado para o Summit 2027.
    oculto: true,
    titulo: "PMI-DF Summit 2026",
    descricao:
      "Três dias de palestras, painéis e networking com a comunidade de projetos do Distrito Federal. Certificado de participação com carga horária de até 20 horas e elegibilidade para PDUs.",
    destaque: "9 a 11 de novembro · Monumental Eventos, Brasília/DF",
    ctaLabel: "Garanta seu ingresso",
    ctaHref: "https://www.sympla.com.br/evento/pmi-df-summit-2026/3199543",
    ctaExterno: true,
    // Pílula branca com texto em gradiente: é o CTA de compra da página, e
    // precisa pesar mais que o "Saiba mais" translúcido do outro slide.
    ctaVariante: "claro",
    fundo: "bg-[linear-gradient(110deg,#210040_0%,#4F17A8_55%,#012F44_100%)]",
    deco: { src: assets.formas.circuloCiano, classe: "w-[190px] xl:w-[230px]" },
  },
];

/** Os slides no ar — é o que o carrossel recebe. */
export const BANNERS: BannerDestaque[] = TODOS_OS_BANNERS.filter((banner) => !banner.oculto);

/**
 * Cada iniciativa recebe a forma da própria família cromática: triângulo roxo
 * para Filiação, pentágono azul para o Student Club, círculo laranja para o
 * Voluntariado — a mesma lógica de cor dos gradientes.
 *
 * As formas são centralizadas na área reservada pelo `pt-[190px]` do card e
 * encolhem no mobile, onde o card é mais estreito.
 */
export const INICIATIVAS: Iniciativa[] = [
  {
    titulo: "Filiação",
    descricao:
      "Acesso global, local e benefícios. Conecte-se a mais de 750 mil profissionais. Receba publicações, ferramentas e descontos exclusivos.",
    href: "/filiacao",
    gradiente: "bg-[linear-gradient(180deg,#000000_0%,#1F0942_60%)]",
    deco: {
      src: assets.formas.trianguloRoxo,
      largura: 143,
      altura: 124,
      classe: "left-1/2 top-6 w-[128px] -translate-x-1/2 md:w-[143px]",
    },
  },
  {
    titulo: "Student Club",
    descricao:
      "Para estudantes que pensam grande. Networking e eventos voltados ao início de carreira. O primeiro passo no mundo dos projetos.",
    href: "/student-club",
    gradiente: "bg-[linear-gradient(180deg,#000000_0%,#023041_40%)]",
    deco: {
      src: assets.formas.pentagonoAzul,
      largura: 147,
      altura: 143,
      classe: "left-1/2 top-8 w-[132px] -translate-x-1/2 md:w-[147px]",
    },
  },
  {
    titulo: "Voluntariado",
    descricao:
      "Construa o PMI-DF com a gente. Ocupe um cargo, lidere iniciativas e desenvolva habilidades reais de liderança. Doe tempo, colha experiência e networking.",
    href: "/voluntariado",
    gradiente: "bg-[linear-gradient(180deg,#000000_0%,#E35308_100%)]",
    deco: {
      src: assets.formas.circuloLaranja,
      largura: 138,
      altura: 138,
      classe: "left-1/2 top-8 w-[124px] -translate-x-1/2 md:w-[138px]",
    },
  },
];

export const EVENTOS: Evento[] = [
  {
    data: "09 NOV 2026",
    formato: "Presencial",
    titulo: "PMI-DF Summit 2026",
    descricao:
      "Reunindo profissionais, estudantes, empresas e especialistas para compartilhar tendências, experiências e oportunidades de networking.",
    href: "https://www.sympla.com.br/",
    gradiente: "bg-[linear-gradient(180deg,#841E04_0%,#FF610F_76%)]",
    chipTexto: "bg-[linear-gradient(90deg,#FF610F_0%,#841E04_100%)]",
  },
  {
    data: "26 NOV 2026",
    formato: "Online",
    titulo: "Webinar | O fator humano nos projetos",
    descricao:
      "Voltado para profissionais, estudantes e líderes que desejam desenvolver uma visão mais estratégica e humana sobre gestão de projetos.",
    href: "https://www.sympla.com.br/",
    gradiente: "bg-[linear-gradient(180deg,#1F0942_0%,#4F17A8_100%)]",
    chipTexto: "bg-[linear-gradient(90deg,#8A38F5_0%,#1F0942_100%)]",
  },
  {
    data: "29 NOV 2026",
    formato: "Online",
    titulo: "Workshop: Preparação para PMP",
    descricao:
      "Voltado para profissionais que desejam se preparar para a certificação PMP®, uma das credenciais mais reconhecidas no mundo.",
    href: "https://www.sympla.com.br/",
    gradiente: "bg-[linear-gradient(180deg,#023041_0%,#057BA7_100%)]",
    chipTexto: "bg-[linear-gradient(90deg,#1AC7FF_0%,#023041_100%)]",
  },
];

export const MANTENEDORES: Mantenedor[] = [
  { nome: "BRB Lab", src: assets.mantenedores.brbLab, w: 186, h: 161 },
  { nome: "Brisk", src: assets.mantenedores.brisk, w: 236, h: 80 },
  { nome: "SmartKanvas", src: assets.mantenedores.smartkanvas, w: 314, h: 89 },
];
