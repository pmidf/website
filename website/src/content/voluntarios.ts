import { assets } from "@/content/assets";
import type { AreaDiretoria, Conselho, MembroComiteGoverno, MembroEquipe, Posicao } from "@/types";

/**
 * "Nossa equipe" — conteúdo de `/quem-somos/voluntarios`.
 *
 * A URL ficou a antiga (já indexada e linkada); o nome mudou para "Nossa
 * equipe" porque a página não é o programa de voluntariado (`/voluntariado`),
 * e sim as pessoas que conduzem o capítulo.
 *
 * ## De onde vêm os nomes
 *
 * - **Diretoria**: do organograma da gestão 2025-2026
 *   (`public/assets/paginas/quem-somos/organograma.webp`). Cada área abaixo é
 *   uma coluna da arte: a diretoria no alto, os adjuntos embaixo. As posições
 *   "EM BREVE" viram vagas abertas (`pessoa` ausente) — nenhum nome inventado.
 *   As "Posições eleitas" da legenda são Matheus, Ana, Cristina e Robério.
 * - **Conselhos**: composição informada pela gestão em dez/2026 (Fiscal com
 *   três membros, todos eleitos; Consultivo com quatro).
 * - **Comitê de Governo**: da planilha "Cadastro dos Membros do Comitê"
 *   (membros ativos). Só nome, cargo e órgão vêm para cá; telefone e e-mail da
 *   planilha não são publicados. Cargo vazio na planilha fica vazio aqui.
 *
 * ## Fotos e LinkedIn
 *
 * Salve em `public/assets/paginas/voluntarios/<nome-sobrenome>.webp`, quadrada,
 * 200px de lado (cobre 2× o maior retrato da página, de 96px), registre em
 * `assets.voluntarios` e preencha `foto` na pessoa. `linkedin` só de quem
 * autorizou a divulgação. Sem foto, o card usa o avatar de iniciais.
 */

export const HERO = {
  eyebrow: "Gestão 2025-2026",
  titulo: "Nossa equipe",
  subtitulo:
    "O PMI-DF é feito por quem doa tempo e experiência ao capítulo: a diretoria, os conselhos e o Comitê de Governo.",
};

/* --- Diretoria -------------------------------------------------------------- */

export const DIRETORIA_INTRO = {
  eyebrow: "Diretoria",
  titulo: "Quem conduz o capítulo",
  descricao:
    "Toda a diretoria do PMI-DF é voluntária. Cada área tem uma diretoria e adjuntos que cuidam de frentes específicas — e as posições ainda abertas estão aqui também, à espera de quem queira assumir.",
};

/** Presidência — o topo do organograma. */
export const EXECUTIVA: Posicao[] = [
  {
    cargo: "Presidente",
    pessoa: {
      nome: "Matheus Rocha",
      foto: assets.voluntarios.matheusRocha,
      linkedin: "https://www.linkedin.com/in/matheus-frr/",
    },
    eleita: true,
  },
  {
    cargo: "Vice-presidente",
    pessoa: {
      nome: "Ana Lima",
      foto: assets.voluntarios.anaLima,
      linkedin: "https://www.linkedin.com/in/ana-fernandes-lima/",
    },
    eleita: true,
  },
];

/** Colunas do organograma, da esquerda para a direita. */
export const AREAS: AreaDiretoria[] = [
  {
    nome: "Administração",
    diretoria: {
      cargo: "Diretoria",
      pessoa: {
        nome: "Cristina Duarte",
        foto: assets.voluntarios.cristinaDuarte,
        linkedin: "https://www.linkedin.com/in/cristina-basili-duarte/",
      },
      eleita: true,
    },
    adjuntos: [{ cargo: "Administração" }],
  },
  {
    nome: "Governança",
    diretoria: { cargo: "Diretoria" },
    adjuntos: [{ cargo: "PMO" }, { cargo: "Jurídico", pessoa: { nome: "Thiago Lopes" } }],
  },
  {
    nome: "Comunicação e TI",
    diretoria: { cargo: "Diretoria" },
    adjuntos: [
      { cargo: "Comunicação" },
      {
        cargo: "Tecnologia",
        pessoa: {
          nome: "Vitor Feijó",
          foto: assets.voluntarios.vitorFeijo,
          linkedin: "https://www.linkedin.com/in/vitorfleonardo/",
        },
      },
    ],
  },
  {
    nome: "Relações Institucionais",
    diretoria: { cargo: "Diretoria" },
    adjuntos: [{ cargo: "Governo" }, { cargo: "Parcerias" }],
  },
  {
    nome: "Educação",
    diretoria: { cargo: "Diretoria" },
    adjuntos: [
      {
        cargo: "Educação",
        pessoa: {
          nome: "Karina Batista",
          foto: assets.voluntarios.karinaBatista,
          linkedin: "https://www.linkedin.com/in/karina-batista/",
        },
      },
      { cargo: "Mercado Universitário" },
    ],
  },
  {
    nome: "Engajamento",
    diretoria: {
      cargo: "Diretoria",
      pessoa: {
        nome: "Luiz Clemêncio",
        foto: assets.voluntarios.luizClemencio,
        linkedin: "https://www.linkedin.com/in/luizricardoclemencio/",
      },
    },
    adjuntos: [
      { cargo: "Filiação" },
      {
        cargo: "Voluntariado",
        pessoa: {
          nome: "André Luiz",
          foto: assets.voluntarios.andreLuiz,
          linkedin: "https://www.linkedin.com/in/andr%C3%A9-luiz-nascimento-reis-phd-pmp-8502753a/",
        },
      },
    ],
  },
  {
    nome: "Eventos",
    diretoria: {
      cargo: "Diretoria",
      pessoa: {
        nome: "Renata Marra",
        foto: assets.voluntarios.renataMarra,
        linkedin: "https://www.linkedin.com/in/renatamarra/",
      },
    },
    adjuntos: [{ cargo: "Eventos" }],
  },
  {
    nome: "Certificação",
    diretoria: {
      cargo: "Diretoria",
      pessoa: {
        nome: "Ricardo André",
        foto: assets.voluntarios.ricardoAndre,
        linkedin: "https://www.linkedin.com/in/ricardoandrenascimento/",
      },
    },
    adjuntos: [
      {
        cargo: "Certificação",
        pessoa: {
          nome: "Lucelino de Sousa",
          foto: assets.voluntarios.lucelinoDeSousa,
          linkedin: "https://www.linkedin.com/in/lucelinosousa/",
        },
      },
    ],
  },
  {
    nome: "Projetos Sociais",
    diretoria: {
      cargo: "Diretoria",
      pessoa: {
        nome: "Wanda Marques",
        foto: assets.voluntarios.wandaMarques,
        linkedin: "https://www.linkedin.com/in/wandamarques/",
      },
    },
    adjuntos: [
      { cargo: "Impacto Social" },
      { cargo: "DE&I", pessoa: { nome: "Natasha Rodrigues" } },
    ],
  },
  {
    nome: "Student Club",
    diretoria: {
      cargo: "Presidente",
      pessoa: {
        nome: "Ana Sometes",
        foto: assets.voluntarios.anaSometes,
        linkedin: "https://www.linkedin.com/in/sometes/",
      },
    },
    adjuntos: [
      {
        cargo: "Vice-presidente",
        pessoa: {
          nome: "Hugo de Melo",
          foto: assets.voluntarios.hugoDeMelo,
          linkedin: "https://www.linkedin.com/in/melo-hugo/",
        },
      },
    ],
    rotuloAdjuntos: "Vice-presidência",
    studentClub: true,
  },
];

/* --- Conselho ------------------------------------------------------------- */

export const CONSELHO_INTRO = {
  eyebrow: "Conselho",
  titulo: "Quem acompanha e aconselha",
  descricao:
    "Os conselhos dão equilíbrio à gestão: um acompanha as contas, o outro apoia as decisões estratégicas.",
};

export const CONSELHOS: Conselho[] = [
  {
    nome: "Conselho Fiscal",
    descricao: "Acompanha as contas do capítulo e a prestação de contas de cada gestão.",
    membros: [
      { nome: "Robério Santos", eleita: true },
      { nome: "Teotonio Freitag", eleita: true },
      { nome: "Luiz Carlos", eleita: true },
    ],
  },
  {
    nome: "Conselho Consultivo",
    descricao: "Apoia a diretoria nas decisões estratégicas, com visão de longo prazo.",
    membros: [
      { nome: "José Alves" },
      // Mesma pessoa da palestra do 5º DGPIS: reaproveita foto e LinkedIn de lá.
      {
        nome: "Nathalia Tatagiba",
        foto: assets.dgpis2026.nathaliaTatagiba,
        linkedin: "https://www.linkedin.com/in/nathaliatatagiba",
      },
      { nome: "Giuseppe Janino" },
      { nome: "Rodrigo Loureiro" },
    ],
  },
];

/** Todos os conselheiros, na ordem da página. */
const membrosConselho = CONSELHOS.flatMap((conselho) => conselho.membros);

/* --- Comitê de Governo ---------------------------------------------------- */

export const COMITE_INTRO = {
  eyebrow: "Comitê de Governo",
  titulo: "Gestão de projetos dentro do setor público",
  descricao:
    "Profissionais que gerenciam projetos em órgãos e empresas públicas, federais e distritais, reunidos para levar boas práticas à gestão pública.",
};

/** Liderança do comitê — o card "Comitê Gov" do organograma. */
export const COMITE_LIDERANCA: Posicao = {
  cargo: "Liderança do Comitê de Governo",
  pessoa: {
    nome: "Lilian Campos",
    foto: assets.voluntarios.lilianCampos,
    linkedin: "https://www.linkedin.com/in/lilian-a-p-campos/",
  },
};

/** Membros ativos, na ordem da planilha. */
export const COMITE_MEMBROS: MembroComiteGoverno[] = [
  {
    nome: "Janaina Djenane Souza Catete",
    linkedin: "https://www.linkedin.com/in/janaina-catete-246450181/",
    cargo: "Analista Legislativo – Informática",
    orgao: "Câmara dos Deputados",
    poder: "Legislativo",
  },
  {
    nome: "Lamberto Ricarte Serra Júnior",
    cargo: "Assessor Técnico – Assessoria de Projetos e Gestão",
    orgao: "Câmara dos Deputados",
    poder: "Legislativo",
  },
  {
    nome: "Thaciana Cerqueira",
    foto: assets.voluntarios.thacianaCerqueira,
    linkedin: "https://www.linkedin.com/in/thacianacerqueira/",
    cargo: "Coordenadora-Geral de Fomento em Inteligência Artificial",
    orgao: "MGI",
    orgaoNome: "Ministério da Gestão e da Inovação em Serviços Públicos",
    poder: "Ministérios",
  },
  {
    nome: "Rita Sousa",
    foto: assets.voluntarios.ritaSousa,
    linkedin: "https://www.linkedin.com/in/rita-sousa-/",
    cargo: "Assessora na Assessoria Especial de Controle Interno",
    orgao: "MGI",
    orgaoNome: "Ministério da Gestão e da Inovação em Serviços Públicos",
    poder: "Ministérios",
  },
  {
    nome: "Margareth Fabíola Santos Carneiro",
    foto: assets.voluntarios.margarethFabiolaSantosCarneiro,
    linkedin: "https://www.linkedin.com/in/margarethcarneiro/",
    cargo: "Coordenadora-Geral de Governança de TI",
    orgao: "INEP",
    orgaoNome: "Instituto Nacional de Estudos e Pesquisas Educacionais Anísio Teixeira",
    poder: "Autarquias",
  },
  {
    nome: "Erica Quintela Smith",
    foto: assets.voluntarios.ericaQuintelaSmith,
    linkedin: "https://www.linkedin.com/in/ericaqsmith/",
    cargo: "Gerente do Escritório de Projetos Estratégicos",
    orgao: "Serpro",
    orgaoNome: "Serviço Federal de Processamento de Dados",
    poder: "Estatais",
  },
  {
    // Posto militar no cargo, não no nome: o avatar de iniciais usaria o "M"
    // de "Major" no lugar da inicial do nome.
    nome: "Antônio Henrique Duarte",
    foto: assets.voluntarios.antonioHenriqueDuarte,
    linkedin: "https://www.linkedin.com/in/antonio-henrique-duarte-a400b570/",
    cargo: "Major · Adjunto da Assessoria de Planejamento Estratégico da 4ª SCh do EME",
    orgao: "Exército Brasileiro",
    poder: "Forças Armadas",
  },
  {
    nome: "Ricardo de Assis Teixeira",
    cargo: "Coordenador-Geral de Gestão Estratégica",
    orgao: "MPO",
    orgaoNome: "Ministério do Planejamento e Orçamento",
    poder: "Ministérios",
  },
  {
    nome: "Patrícia Baldez Américo Minervino",
    foto: assets.voluntarios.patriciaBaldezAmericoMinervino,
    linkedin: "https://www.linkedin.com/in/patricia-baldez/",
    cargo: "Coordenadora-Geral do Laboratório de Inovação em Inteligência Artificial",
    orgao: "ENAP",
    orgaoNome: "Escola Nacional de Administração Pública",
    poder: "Autarquias",
  },
  {
    nome: "Luciana Muniz Costa",
    foto: assets.voluntarios.lucianaMunizCosta,
    linkedin: "https://www.linkedin.com/in/lmunizc/",
    cargo: "Gerente de Governança de TI",
    orgao: "Infra S.A.",
    poder: "Estatais",
  },
  {
    nome: "Maria Carolina Ferreira Borges Teixeira",
    cargo: "Auditora Federal de Controle Externo",
    orgao: "TCU",
    orgaoNome: "Tribunal de Contas da União",
    poder: "Controle Externo",
  },
  {
    nome: "Tiago Chaves Oliveira",
    foto: assets.voluntarios.tiagoChavesOliveira,
    linkedin: "https://www.linkedin.com/in/tiago-chaves-oliveira/",
    orgao: "CGU",
    orgaoNome: "Controladoria-Geral da União",
    poder: "Controle Interno",
  },
  {
    nome: "Rodrigo Teruya",
    foto: assets.voluntarios.rodrigoTeruya,
    linkedin: "https://www.linkedin.com/in/rodrigoteruya/",
    orgao: "Banco do Brasil",
    poder: "Estatais",
  },
  {
    nome: "Michel Camelo",
    foto: assets.voluntarios.michelCamelo,
    linkedin: "https://www.linkedin.com/in/michelcamelo/",
    orgao: "Marinha do Brasil",
    poder: "Forças Armadas",
  },
  {
    nome: "Regina de Lima Cavalcante",
    foto: assets.voluntarios.reginaDeLimaCavalcante,
    linkedin: "https://www.linkedin.com/in/reginacavalcante/",
    cargo: "Gerente de Inovação",
    orgao: "BRB LAB",
    poder: "Estatais",
  },
  {
    nome: "Juliana Sousa Nogueira",
    foto: assets.voluntarios.julianaSousaNogueira,
    linkedin: "https://www.linkedin.com/in/juliana-nogueira-agile/",
    orgao: "TJDFT",
    orgaoNome: "Tribunal de Justiça do Distrito Federal e dos Territórios",
    poder: "Judiciário",
  },
];

/* --- Totais (derivados, nunca escritos à mão) ------------------------------ */

const posicoesDiretoria: Posicao[] = [
  ...EXECUTIVA,
  ...AREAS.flatMap((area) => [area.diretoria, ...area.adjuntos]),
];

const ocupadas = (lista: Posicao[]) => lista.filter((posicao) => posicao.pessoa);

/** Instituições distintas do comitê, na ordem em que aparecem. */
export const COMITE_INSTITUICOES = [...new Set(COMITE_MEMBROS.map((membro) => membro.orgao))];

export const TOTAIS = {
  diretoria: ocupadas(posicoesDiretoria).length,
  vagas: posicoesDiretoria.length - ocupadas(posicoesDiretoria).length,
  areas: AREAS.length,
  conselho: membrosConselho.length,
  comite: COMITE_MEMBROS.length + (COMITE_LIDERANCA.pessoa ? 1 : 0),
};

export const TOTAL_PESSOAS = TOTAIS.diretoria + TOTAIS.conselho + TOTAIS.comite;

/**
 * Trocas de lugar que valem só para o mosaico do Hero.
 *
 * O tamanho de cada bolinha vem da posição dela na lista (`TAMANHOS`, em
 * `components/voluntarios/Hero.tsx`), e a lista segue a ordem da página.
 * Trocar duas pessoas de lugar aqui muda quem ganha destaque no mosaico sem
 * mexer na ordem das seções. Nome que não existir quebra o build, de
 * propósito: melhor um erro claro que uma troca ignorada em silêncio.
 */
const TROCAS_NO_MOSAICO: [string, string][] = [
  // A vice-presidente na bolinha maior da primeira fileira.
  ["Vitor Feijó", "Ana Lima"],
];

/** Todas as pessoas, na ordem da página. */
const pessoasEmOrdem: { pessoa: MembroEquipe; secao: SecaoId }[] = [
  ...ocupadas(posicoesDiretoria).map((p) => ({
    pessoa: p.pessoa!,
    secao: "diretoria" as const,
  })),
  ...membrosConselho.map((pessoa) => ({ pessoa, secao: "conselho" as const })),
  ...(COMITE_LIDERANCA.pessoa
    ? [{ pessoa: COMITE_LIDERANCA.pessoa, secao: "comite-de-governo" as const }]
    : []),
  ...COMITE_MEMBROS.map((pessoa) => ({
    pessoa,
    secao: "comite-de-governo" as const,
  })),
];

/** Todas as pessoas, para o mosaico do Hero: a ordem da página, com as trocas acima. */
export const TODAS_AS_PESSOAS = TROCAS_NO_MOSAICO.reduce((lista, [nomeA, nomeB]) => {
  const a = lista.findIndex((item) => item.pessoa.nome === nomeA);
  const b = lista.findIndex((item) => item.pessoa.nome === nomeB);
  if (a < 0 || b < 0) {
    throw new Error(`TROCAS_NO_MOSAICO: "${a < 0 ? nomeA : nomeB}" não está na equipe.`);
  }
  const trocada = [...lista];
  [trocada[a], trocada[b]] = [trocada[b], trocada[a]];
  return trocada;
}, pessoasEmOrdem);

/* --- Navegação entre seções ----------------------------------------------- */

export type SecaoId = "diretoria" | "conselho" | "comite-de-governo";

export const SECOES: { id: SecaoId; rotulo: string; total: number }[] = [
  { id: "diretoria", rotulo: "Diretoria", total: TOTAIS.diretoria },
  { id: "conselho", rotulo: "Conselho", total: TOTAIS.conselho },
  {
    id: "comite-de-governo",
    rotulo: "Comitê de Governo",
    total: TOTAIS.comite,
  },
];

/* --- Fechamento ------------------------------------------------------------ */

/** Bloco final: convite para entrar no time. As vagas moram no VEP do PMI Global. */
export const CTA_FINAL = {
  titulo: "Quer fazer parte da equipe?",
  descricao:
    "As vagas de voluntariado do capítulo — inclusive as posições abertas desta página — são publicadas no VEP, o portal de engajamento do PMI. Escolha uma área, candidate-se e venha construir o PMI-DF com a gente.",
  ctaLabel: "Ver vagas abertas",
  ctaSecundarioLabel: "Como funciona o voluntariado",
  ctaSecundarioHref: "/voluntariado",
};
