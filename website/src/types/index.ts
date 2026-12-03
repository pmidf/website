import type { IconType } from "react-icons";

import type { VarianteBotao } from "@/components/ui/Botao";

/**
 * Contratos de dados do site institucional PMI-DF.
 *
 * Estes tipos descrevem o *conteúdo* (o que vem de `src/content/`), não as
 * props de componentes — props ficam junto de cada componente. Assim, trocar a
 * origem do conteúdo (CMS, JSON, API) não obriga a mexer na camada visual.
 */

/** Item de navegação do Header e de listas de links internos. */
export type NavLink = {
  label: string;
  href: string;
};

/**
 * Rede social exibida no rodapé. Sempre link externo.
 *
 * `Icone` é o componente vindo de `react-icons` — glifo em `currentColor`, e
 * não um arquivo em `public/`. Herdar a cor do texto é o que permite o hover
 * funcionar sem trocar de imagem.
 */
export type RedeSocial = {
  nome: string;
  href: string;
  Icone: IconType;
};

/**
 * Arte decorativa posicionada em absoluto dentro de um card.
 *
 * `largura`/`altura` são as dimensões **intrínsecas** do arquivo (o `viewBox`
 * do SVG). O navegador deriva a altura renderizada dessa proporção, então um
 * número errado aqui espreme a forma — não são valores de layout.
 */
export type Deco = {
  src: string;
  largura: number;
  altura: number;
  /** Classes de posicionamento e tamanho responsivo dentro do card. */
  classe: string;
};

/**
 * Slide do carrossel de destaques da home.
 *
 * `destaque` é a linha de reforço abaixo da descrição — as siglas das
 * credenciais num slide, a data e o local do evento no outro. Muda de papel
 * conforme o assunto, mas ocupa sempre a mesma posição na composição.
 */
export type BannerDestaque = {
  id: string;
  /** Fora do carrossel, mas guardado para reaproveitar (evento já realizado). */
  oculto?: boolean;
  titulo: string;
  descricao: string;
  destaque: string;
  ctaLabel: string;
  ctaHref: string;
  /** Inscrição fora do site (Sympla) abre em nova aba. */
  ctaExterno?: boolean;
  ctaVariante: VarianteBotao;
  /** Classe Tailwind do fundo do card. */
  fundo: string;
  /** Arte decorativa da direita: caminho e largura da coluna que a contém. */
  deco: { src: string; classe: string };
};

/** Card da seção "Conheça mais das nossas iniciativas". */
export type Iniciativa = {
  titulo: string;
  descricao: string;
  href: string;
  /** Classe Tailwind do gradiente de fundo do card. */
  gradiente: string;
  deco: Deco;
};

/** Formato de realização de um evento. */
export type FormatoEvento = "Presencial" | "Online" | "Híbrido";

/** Card da seção "Eventos". `href` aponta para inscrição externa (Sympla). */
export type Evento = {
  data: string;
  formato: FormatoEvento;
  titulo: string;
  descricao: string;
  href: string;
  /** Classe Tailwind do gradiente de fundo do card. */
  gradiente: string;
  /** Gradiente aplicado ao texto do chip de formato (via `bg-clip-text`). */
  chipTexto: string;
};

/** Logo de mantenedor. `w`/`h` são as dimensões intrínsecas do arquivo. */
export type Mantenedor = {
  nome: string;
  src: string;
  w: number;
  h: number;
};

/* --- Página Eventos ------------------------------------------------------- */

/**
 * Evento da agenda. Mais rico que o `Evento` da home, que é um resumo de três
 * cards: aqui entram `id`, `categoria` e `local`, usados pelos filtros.
 *
 * O visual sai do `formato` (ver `ESTILO_FORMATO` em `content/eventos.ts`);
 * `gradiente` existe só para os casos em que o protótipo foge dessa regra.
 */
export type EventoAgenda = {
  id: string;
  data: string;
  formato: FormatoEvento;
  categoria: string;
  titulo: string;
  local: string;
  descricao: string;
  href: string;
  /** Sobrescreve o gradiente derivado do formato. */
  gradiente?: string;
};

/** Passo da seção "Como se inscrever". O número é gerado pela ordem da lista. */
export type PassoInscricao = {
  titulo: string;
  descricao: string;
};

/** Card da seção "Faça parte da programação". */
export type ConviteParticipacao = {
  titulo: string;
  descricao: string;
  ctaLabel: string;
  ctaHref: string;
  ctaVariante: "escuro" | "contorno-escuro";
};

/* --- Página Filiação ------------------------------------------------------ */

/**
 * Um dos três motivos para se filiar.
 *
 * Tem duas apresentações: no mobile é um card colorido (`cor`); no desktop, o
 * texto sobreposto a uma forma geométrica posicionada em absoluto. Os dois
 * tratamentos leem o mesmo `texto` — a duplicação está no estilo, não no
 * conteúdo.
 */
export type MotivoFiliacao = {
  texto: string;
  /** Classe de fundo do card no mobile, na cor da forma correspondente. */
  cor: string;
  forma: Deco;
  /** Posicionamento do texto sobre a composição do desktop. */
  textoClasse: string;
};

/** Item das listas de benefícios (PMI Global e PMI-DF). */
export type Beneficio = {
  titulo: string;
  descricao: string;
  /**
   * Ícone do clube de benefícios local. Opcional porque o protótipo desenha
   * ícone só em parte dos itens.
   */
  Icone?: IconType;
};

/** Categoria de anuidade exibida na seção "Investimento". */
export type CategoriaFiliacao = {
  titulo: string;
  descricao: string;
  /** Classe da barrinha colorida no topo do card. */
  barra: string;
};

/** Par pergunta/resposta do acordeão de dúvidas. */
export type PerguntaFrequente = {
  pergunta: string;
  resposta: string;
};

/* --- Página Voluntariado -------------------------------------------------- */

/**
 * Card de título + descrição identificado por uma cor.
 *
 * Serve a duas seções de Voluntariado com formatos visuais distintos — nos
 * benefícios a cor pinta o card inteiro, no Student Club pinta só o quadrado
 * do topo. O que elas compartilham é o dado, não o layout.
 */
export type CardColorido = {
  titulo: string;
  descricao: string;
  /** Classe Tailwind de fundo. */
  cor: string;
};

/** Passo de "Como começar". O número vem da ordem da lista. */
export type PassoVoluntariado = {
  titulo: string;
  descricao: string;
};

/* --- Página Mentoring ----------------------------------------------------- */

/**
 * Um dos dois públicos do programa, com os requisitos do edital.
 *
 * `perfil` define a variante visual do card (gradiente roxo vs. branco) e
 * `ctaHref` é um destino diferente por público: mentores se inscrevem pelo VEP
 * do PMI Global, mentorados por formulário.
 */
export type PerfilMentoring = {
  perfil: "mentorado" | "mentor";
  titulo: string;
  descricao: string;
  requisitos: string[];
  ctaLabel: string;
  ctaHref: string;
};

/** Etapa numerada da seção "Etapas do programa". */
export type EtapaCiclo = {
  titulo: string;
  descricao: string;
};

/** Linha da tabela de cronograma: uma fase do ciclo e a janela em que ocorre. */
export type FaseCronograma = {
  fase: string;
  data: string;
};

/* --- Página Quem Somos ----------------------------------------------------- */

/** Um trecho de texto corrido; `forte` marca o pedaço que vai em `<strong>`. */
export type Segmento = {
  texto: string;
  forte?: boolean;
};

/** Um dos dois blocos de texto da Seção 2 ("O que é o PMI e o PMI-DF"). */
/** Cada item de `paragrafos` é um `<p>` próprio, sem margem entre eles —
 * é assim que o Figma estrutura o texto (2 parágrafos no Bloco 1, 3 no
 * Bloco 2), não como um único bloco corrido. */
export type BlocoInstitucional = {
  titulo: string;
  paragrafos: Segmento[][];
};

/** Item da linha do tempo (Seção 3). `cor` é uma cor/gradiente CSS literal — o
 * Figma usa um valor diferente por marco, não um enum reaproveitável. */
export type MarcoTrajetoria = {
  ano: string;
  texto: string;
  cor: string;
};

/** Idiomas em que as biografias dos presidentes existem. */
export type Idioma = "pt" | "en";

/**
 * Presidente do capítulo (Seção 5 de Quem Somos e galeria completa em
 * `/quem-somos/presidentes`).
 *
 * Tudo além de nome e período é opcional porque a galeria é preenchida aos
 * poucos: sem `foto` o card cai no avatar de iniciais, sem `bio` mostra só a
 * identificação, e sem `linkedin` some o botão. Nenhuma dessas ausências
 * quebra a grade.
 *
 * `bio` guarda as duas versões de cada parágrafo, na mesma ordem, e
 * `bioOriginal` diz qual delas a pessoa de fato escreveu — a outra é tradução,
 * e a página sinaliza isso ao leitor.
 */
export type Presidente = {
  nome: string;
  periodo: string;
  foto?: string;
  linkedin?: string;
  bioOriginal?: Idioma;
  bio?: Record<Idioma, string[]>;
};

/** Depoimento (Seção 6). `lado` decide de que lado a foto fica; `cardGradiente`
 * e `chipGradiente` são valores CSS literais, um por pessoa. */
export type Depoimento = {
  foto: string;
  nome: string;
  papel: string;
  chipGradiente: string;
  citacao: string;
  cardGradiente: string;
  lado: "esquerda" | "direita";
};

/* --- Página Certificações -------------------------------------------------- */

/**
 * Credencial exibida nos cards de certificação.
 *
 * A anatomia vem do site do PMI Global, inclusive a forma geométrica: o
 * `grupo` decide se o card é escuro (principais) ou claro (especializadas), e
 * `forma` é o gem que identifica a família da credencial.
 */
export type CertificacaoPMI = {
  grupo: "principal" | "especializada";
  /** Sufixo do id do gradiente do gem — precisa ser único na página. */
  id: string;
  sigla: string;
  titulo: string;
  experiencia: string;
  descricao: string;
  href: string;
  /** Classe Tailwind de fundo do card. */
  fundo: string;
  /** Classe Tailwind da cor da sigla. */
  sigla_cor: string;
  /** Peça geométrica do PMI. As três têm proporções diferentes. */
  gem: string;
  gemLargura: number;
  gemAltura: number;
};

/* --- Página Eleições ------------------------------------------------------ */

/** Cargo em disputa. `cor` é a barra que identifica o card. */
export type CargoEleicao = {
  titulo: string;
  descricao: string;
  cor: string;
};

/** Etapa do processo eleitoral. O número vem da ordem da lista. */
export type EtapaEleicao = {
  titulo: string;
  descricao: string;
};

/**
 * Data do cronograma.
 *
 * `marco` destaca o que a pessoa não pode perder (abertura e encerramento da
 * votação, posse) — o resto é informativo.
 */
export type MarcoCronograma = {
  data: string;
  descricao: string;
  marco?: string;
};

/** Documento oficial. Sem `href`, o card fica desabilitado como "em breve". */
export type DocumentoEleicao = {
  titulo: string;
  descricao: string;
  acao: string;
  href?: string;
};

/** Membro do Comitê Eleitoral. `preside` destaca quem o preside. */
export type MembroComite = {
  nome: string;
  papel: string;
  preside?: boolean;
};

/* --- Página Student Club --------------------------------------------------- */

/**
 * Depoimento de um estudante do clube.
 *
 * `foto` é opcional pelo mesmo motivo da galeria de presidentes: sem arquivo,
 * o card cai no avatar de iniciais em vez de abrir um buraco na grade.
 * `paragrafos` guarda o texto como a pessoa escreveu, quebra por quebra.
 */
export type DepoimentoEstudante = {
  nome: string;
  paragrafos: string[];
  linkedin: string;
  foto?: string;
};

/* --- Nossa equipe (`/quem-somos/voluntarios`) ----------------------------- */

/**
 * Pessoa da equipe do capítulo.
 *
 * `foto` e `linkedin` são opcionais: a página é alimentada aos poucos, e quem
 * ainda não tem foto entra com avatar de iniciais em vez de ficar de fora.
 */
export type MembroEquipe = {
  nome: string;
  foto?: string;
  linkedin?: string;
};

/**
 * Uma posição do organograma.
 *
 * Sem `pessoa`, é uma vaga aberta — as posições "EM BREVE" da arte. Elas
 * aparecem na página como convite para o VEP, em vez de sumirem: o vazio
 * também informa quem quer se voluntariar.
 *
 * `eleita` marca as "Posições eleitas" da legenda do organograma.
 */
export type Posicao = {
  cargo: string;
  pessoa?: MembroEquipe;
  eleita?: boolean;
};

/**
 * Uma coluna do organograma: a diretoria de uma área e os adjuntos logo
 * abaixo dela. `rotuloAdjuntos` nomeia o segundo nível (padrão: "Diretoria
 * adjunta"; no Student Club, "Vice-presidência"). `studentClub` muda só a
 * cor — é a cor própria que o Student Club tem na legenda.
 */
export type AreaDiretoria = {
  nome: string;
  diretoria: Posicao;
  adjuntos: Posicao[];
  rotuloAdjuntos?: string;
  studentClub?: boolean;
};

/** Pessoa de um conselho; `eleita` marca quem ocupa posição eleita. */
export type MembroConselho = MembroEquipe & { eleita?: boolean };

/** Conselho, com a frase que explica o papel dele e quem o compõe. */
export type Conselho = { nome: string; descricao: string; membros: MembroConselho[] };

/**
 * Membro do Comitê de Governo.
 *
 * `orgao` é o nome curto (a sigla, quando há); `orgaoNome`, o nome por
 * extenso, para o `title` da sigla. `poder` é o recorte da planilha do
 * comitê ("Legislativo", "Estatais"…).
 *
 * Contato (telefone, e-mail) fica de fora de propósito: a planilha de origem
 * tem, o site não publica.
 */
export type MembroComiteGoverno = MembroEquipe & {
  cargo?: string;
  orgao: string;
  orgaoNome?: string;
  poder: string;
};

/* --- Palestrantes de evento ----------------------------------------------- */

/**
 * Pessoa que fala num evento com landing própria (hoje, o 5º DGPIS).
 *
 * `id` é um slug estável: monta os `id`s das abas e painéis da seção e é o
 * nome do arquivo da foto em `public/assets/paginas/`. Os demais campos são
 * opcionais pelo mesmo motivo da galeria de voluntários — a lista é publicada
 * antes de todo o material chegar. Sem foto, o card cai no avatar de iniciais;
 * sem cargo, bio ou LinkedIn, aquele item some do painel.
 */
export type Palestrante = {
  id: string;
  nome: string;
  cargo?: string;
  bio?: string;
  linkedin?: string;
  foto?: string;
};

/* --- Notícias ------------------------------------------------------------- */

/**
 * Editoria da notícia. Decide o chip do card e o gradiente da capa quando a
 * notícia não tem imagem (ver `ESTILO_CATEGORIA` em `content/noticias.ts`).
 */
export type CategoriaNoticia = "PMI-DF na mídia" | "Comunicado" | "Comunidade PMI" | "Artigo";

/**
 * O que todo item de `/noticias` tem, venha de onde vier.
 *
 * `data` vem em ISO (`AAAA-MM-DD`) para ordenar por comparação de texto e
 * alimentar o `<time dateTime>`; o texto exibido sai de `formatarData`.
 * `imagem` é opcional: sem ela, o card ganha uma capa gerada com as cores da
 * marca em vez de abrir um buraco na grade.
 */
type NoticiaBase = {
  /** Slug estável — chave de lista e, nas internas, o fim da URL. */
  id: string;
  titulo: string;
  /** Uma ou duas frases, até ~200 caracteres. */
  resumo: string;
  data: string;
  categoria: CategoriaNoticia;
  /** Imagem do card (16:9), sempre via `assets.noticias.*`. */
  imagem?: string;
  /** Fixa o item no card grande, mesmo que haja notícias mais novas. */
  destaque?: boolean;
};

/**
 * Matéria publicada fora do site (imprensa, PMI.org, LinkedIn…).
 *
 * `veiculo` é quem publicou — é o que o card mostra para a pessoa saber para
 * onde vai antes de clicar.
 */
export type NoticiaExterna = NoticiaBase & {
  tipo: "externa";
  /** URL externa absoluta. */
  href: string;
  veiculo: string;
};

/** Matéria publicada no próprio site, em `/noticias/<id>`. */
export type NoticiaInterna = NoticiaBase & {
  tipo: "interna";
  materia: Materia;
};

export type Noticia = NoticiaExterna | NoticiaInterna;

/**
 * Foto de matéria. `largura`/`altura` são as dimensões do arquivo — o
 * `next/image` precisa delas para reservar o espaço antes de a imagem chegar.
 */
export type FotoMateria = {
  src: string;
  largura: number;
  altura: number;
  alt: string;
  /** Texto da legenda, como veio do release. */
  legenda: string;
  /** "Foto: Divulgação/PMI-DF". */
  credito: string;
};

/**
 * Número do painel "em números". `prefixo` é parte da frase ("mais de",
 * "quase"), não decoração: lido em sequência, o tile diz "mais de 650
 * participantes" — sem `+` ou `~`, que o leitor de tela soletraria.
 */
export type NumeroMateria = {
  prefixo?: string;
  valor: string;
  rotulo: string;
};

export type CitacaoMateria = {
  texto: string;
  autor: string;
  cargo: string;
  foto?: string;
};

/**
 * Pedaço do corpo da matéria, na ordem de leitura.
 *
 * O texto vem em blocos tipados, e não em HTML ou Markdown, pelo mesmo motivo
 * do resto de `content/`: o componente decide o visual e o conteúdo não carrega
 * markup. Os blocos especiais (números, foto com citação) são os que quebram a
 * coluna de texto.
 */
export type BlocoMateria =
  | { tipo: "paragrafo"; texto: string; lead?: boolean }
  | { tipo: "secao"; id: string; titulo: string }
  | { tipo: "numeros"; titulo: string; itens: NumeroMateria[] }
  | { tipo: "fotoCitacao"; foto: FotoMateria; citacao: CitacaoMateria };

export type Materia = {
  /** Linha acima do título ("Release · PMI-DF Summit 2026"). */
  chapeu: string;
  /** Rótulo curto da trilha de navegação. */
  tituloCurto: string;
  /** Subtítulo que resume a matéria logo abaixo do título. */
  linhaFina: string;
  local: string;
  autoria: string;
  capa: FotoMateria;
  /** Imagem de compartilhamento, 1200 × 630 em JPEG. */
  og: string;
  corpo: BlocoMateria[];
  /** Texto institucional do fim do release ("Sobre o PMI-DF"). */
  sobre: { titulo: string; texto: string; link?: { rotulo: string; href: string } };
  /** Arquivo original para download (o release em PDF). */
  anexo?: { rotulo: string; href: string; tamanho: string };
};
