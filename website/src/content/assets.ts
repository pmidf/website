/**
 * Dicionário único de assets estáticos.
 *
 * Nenhum componente escreve caminho de imagem "na mão": todos importam daqui.
 * Renomear um arquivo exportado do Figma vira uma edição em um só lugar, e o
 * TypeScript aponta imediatamente quem usava a chave removida.
 *
 * Organização de `public/assets/` (ver README de lá):
 *   marca/        identidade — vale para o site inteiro
 *   formas/       geometria decorativa do design system, reaproveitável
 *   mantenedores/ logos de parceiros
 *   paginas/<rota>/ fotos e artes exclusivas de uma página só
 *
 * Todos os bitmaps são .webp: o export estático não tem otimizador em runtime,
 * então a compressão é feita uma vez, na entrada do repositório.
 */
export const assets = {
  marca: {
    /**
     * Lockup padrão (193 × 75), texto azul-escuro — só funciona sobre fundo
     * claro. Falta a versão branca para uso sobre o roxo do Hero.
     */
    logo: "/assets/marca/logo-pmidf.webp",
  },

  /**
   * Formas geométricas da identidade. Ficam fora de `paginas/` de propósito:
   * as mesmas peças reaparecem em Sobre, Eventos e InCompany.
   */
  formas: {
    losangosLaranja: "/assets/formas/losangos-laranja.webp",
    pentagonoAzul: "/assets/formas/pentagono-azul.webp",
    trianguloRoxo: "/assets/formas/triangulo-roxo.webp",
    circuloLaranja: "/assets/formas/circulo-laranja.webp",
    capsulaGradiente: "/assets/formas/capsula-gradiente.webp",
    /* Versões grandes, usadas na composição de "Por que se filiar". */
    circuloCiano: "/assets/formas/circulo-ciano.webp",
    trianguloLaranja: "/assets/formas/triangulo-laranja.webp",
    pentagonoRoxo: "/assets/formas/pentagono-roxo.webp",
  },

  /**
   * Peças geométricas das certificações, baixadas do próprio PMI Global
   * (`cert-hero-shapes`): círculo para a CAPM, triângulo para a PMP e
   * pentágono para as especializadas.
   *
   * Vieram com ~55px de moldura transparente em volta, que empurrava o
   * desenho para dentro do card — foram aparadas até o conteúdo. O alfa é
   * original, então a peça assenta sobre qualquer fundo.
   */
  certificacoes: {
    gemCapm: "/assets/certificacoes/gem-capm.webp",
    gemPmp: "/assets/certificacoes/gem-pmp.webp",
    gemEspecializacao: "/assets/certificacoes/gem-especializacao.webp",
  },

  mantenedores: {
    brbLab: "/assets/mantenedores/brb-lab.webp",
    brisk: "/assets/mantenedores/brisk.webp",
    smartkanvas: "/assets/mantenedores/smartkanvas.webp",
  },

  /**
   * Ícones de redes sociais não moram aqui: vêm de `react-icons` (Font Awesome
   * 6 Brands), declarados em `src/content/navegacao.ts`.
   */

  /** Artes exclusivas da home. Outras páginas ganham a própria chave aqui. */
  home: {
    heroFundo: "/assets/paginas/home/hero-fundo.webp",
    heroBrasilia: "/assets/paginas/home/hero-brasilia.webp",
  },

  eventos: {
    /**
     * Fundo do banner "Evento em destaque" (1115 × 396). O gradiente e os
     * círculos decorativos já vêm embutidos na arte — não há gradiente CSS
     * nem SVGs de ornamento nessa seção.
     */
    banner: "/assets/paginas/eventos/banner.webp",
  },

  /**
   * Artes do 5º DGPIS (`/eventos/dgpis-2026`): retratos dos palestrantes, usados
   * em `content/dgpis-2026.ts`, e logos do bloco de marcas da página (realização,
   * parceiros institucionais e apoio).
   *
   * Retratos: mesma política dos presidentes — fotos de perfil do LinkedIn,
   * baixadas e convertidas para .webp com 400px de lado, ou no tamanho
   * original quando menor — Nathalia, Erik e Rômulo vieram com 200px e não foram
   * ampliados. Versionadas aqui porque as URLs do `media.licdn.com` são
   * assinadas e expiram. A do Flávio tem fundo transparente (recorte),
   * preservado: o roxo da seção aparece atrás. As de Ana, Claudio, Thalyta e
   * David foram aparadas em alguns pixels, para tirar uma borda que vazava no recorte
   * circular.
   *
   * Logos: fundo transparente e texto escuro, só funcionam sobre fundo claro. A
   * do PMI-DF não está aqui — é `marca.logo` —, nem as de apoio, que são
   * mantenedores. A do Instituto Bancorbrás veio do SVG do site do instituto.
   */
  dgpis2026: {
    matheusRocha: "/assets/paginas/dgpis-2026/matheus-rocha.webp",
    anaLima: "/assets/paginas/dgpis-2026/ana-lima.webp",
    cristinaDuarte: "/assets/paginas/dgpis-2026/cristina-duarte.webp",
    claudioRoberto: "/assets/paginas/dgpis-2026/claudio-roberto.webp",
    nathaliaTatagiba: "/assets/paginas/dgpis-2026/nathalia-tatagiba.webp",
    daniEstevam: "/assets/paginas/dgpis-2026/dani-estevam.webp",
    lucasRamalhoMaciel: "/assets/paginas/dgpis-2026/lucas-ramalho-maciel.webp",
    erikFerraz: "/assets/paginas/dgpis-2026/erik-ferraz.webp",
    flavioAlmeidaBatista: "/assets/paginas/dgpis-2026/flavio-almeida-batista.webp",
    ricardoAssis: "/assets/paginas/dgpis-2026/ricardo-assis.webp",
    thalytaCabral: "/assets/paginas/dgpis-2026/thalyta-cabral.webp",
    larissaSampaio: "/assets/paginas/dgpis-2026/larissa-sampaio.webp",
    daltonLeca: "/assets/paginas/dgpis-2026/dalton-leca.webp",
    romuloSantos: "/assets/paginas/dgpis-2026/romulo-santos.webp",
    karenCalixto: "/assets/paginas/dgpis-2026/karen-calixto.webp",
    mariaClaudiaNunes: "/assets/paginas/dgpis-2026/maria-claudia-nunes.webp",
    davidBorges: "/assets/paginas/dgpis-2026/david-borges.webp",
    logoPmi: "/assets/paginas/dgpis-2026/logo-pmi.webp",
    /** TODO: pedir versão maior. Só recebemos esta, de 108 × 29px. */
    logoPmwb: "/assets/paginas/dgpis-2026/logo-pmwb.webp",
    logoPmief: "/assets/paginas/dgpis-2026/logo-pmief.webp",
    logoInstitutoBancorbras: "/assets/paginas/dgpis-2026/logo-instituto-bancorbras.webp",
    logoAbrace: "/assets/paginas/dgpis-2026/logo-abrace.webp",
  },

  /**
   * Retratos da página Nossa equipe (`/quem-somos/voluntarios`), usados em
   * `content/voluntarios.ts`.
   *
   * Fotos de perfil do LinkedIn, versionadas aqui porque as URLs do
   * `media.licdn.com` são assinadas e expiram. Todas com 200px de lado, o
   * dobro do maior retrato da página (96px), para telas 2×. Ajustes feitos
   * na conversão:
   * - Antônio: era de corpo inteiro; recortada no rosto, para continuar
   *   reconhecível no card de 52px.
   * - Lucelino: o original já vinha recortado em círculo sobre branco;
   *   recortada por dentro desse círculo, para não sobrar branco na borda.
   * - Renata: o original tinha uma moldura escura de 1px; aparada.
   *
   * Quem não tem arquivo aqui aparece com as iniciais (`ui/Avatar`).
   */
  voluntarios: {
    // Diretoria
    matheusRocha: "/assets/paginas/voluntarios/matheus-rocha.webp",
    anaLima: "/assets/paginas/voluntarios/ana-lima.webp",
    cristinaDuarte: "/assets/paginas/voluntarios/cristina-duarte.webp",
    vitorFeijo: "/assets/paginas/voluntarios/vitor-feijo.webp",
    luizClemencio: "/assets/paginas/voluntarios/luiz-clemencio.webp",
    andreLuiz: "/assets/paginas/voluntarios/andre-luiz.webp",
    renataMarra: "/assets/paginas/voluntarios/renata-marra.webp",
    ricardoAndre: "/assets/paginas/voluntarios/ricardo-andre.webp",
    lucelinoDeSousa: "/assets/paginas/voluntarios/lucelino-de-sousa.webp",
    anaSometes: "/assets/paginas/voluntarios/ana-sometes.webp",
    hugoDeMelo: "/assets/paginas/voluntarios/hugo-de-melo.webp",
    // Comitê de Governo
    lilianCampos: "/assets/paginas/voluntarios/lilian-campos.webp",
    reginaDeLimaCavalcante: "/assets/paginas/voluntarios/regina-de-lima-cavalcante.webp",
    thacianaCerqueira: "/assets/paginas/voluntarios/thaciana-cerqueira.webp",
    ritaSousa: "/assets/paginas/voluntarios/rita-sousa.webp",
    margarethFabiolaSantosCarneiro:
      "/assets/paginas/voluntarios/margareth-fabiola-santos-carneiro.webp",
    ericaQuintelaSmith: "/assets/paginas/voluntarios/erica-quintela-smith.webp",
    antonioHenriqueDuarte: "/assets/paginas/voluntarios/antonio-henrique-duarte.webp",
    patriciaBaldezAmericoMinervino:
      "/assets/paginas/voluntarios/patricia-baldez-americo-minervino.webp",
    lucianaMunizCosta: "/assets/paginas/voluntarios/luciana-muniz-costa.webp",
    tiagoChavesOliveira: "/assets/paginas/voluntarios/tiago-chaves-oliveira.webp",
    julianaSousaNogueira: "/assets/paginas/voluntarios/juliana-sousa-nogueira.webp",
    rodrigoTeruya: "/assets/paginas/voluntarios/rodrigo-teruya.webp",
    michelCamelo: "/assets/paginas/voluntarios/michel-camelo.webp",
  },

  /**
   * Fotos da página Filiação — uma por seção, todas 4:3.
   *
   * Antes as três seções repetiam a mesma arte quadrada recortada em círculo.
   * Agora cada uma tem a sua, e o formato deitado mostra o ambiente em vez de
   * um recorte fechado no meio.
   */
  filiacao: {
    /** Salão cheio no Encontro de Filiados. */
    encontro: "/assets/paginas/filiacao/encontro.webp",
    /** Time do capítulo no Projeta Gov. */
    grupo: "/assets/paginas/filiacao/grupo.webp",
    /** Mesa posta e painel do Encontro de Filiados. */
    mesa: "/assets/paginas/filiacao/mesa.webp",
  },

  /**
   * Artes exclusivas da página Quem Somos. Exportadas do Figma via MCP
   * e convertidas para .webp no tamanho de exibição.
   */
  quemSomos: {
    /**
     * Time do capítulo no palco do PMI-DF Summit 2026, na Seção 2. Substituiu
     * a fotografia de Brasília (`hero-brasilia.webp`, ainda na pasta): a seção
     * fala de quem constrói o capítulo, não da cidade.
     *
     * Recortada em 2:3 para a moldura em cápsula, fechada nas pessoas — o
     * original é 3:2 e, aberto, deixaria uma faixa grande de teto vazia.
     */
    voluntarios: "/assets/paginas/quem-somos/voluntarios.webp",
    /**
     * Retratos dos presidentes, servindo a Seção 5 de Quem Somos e à galeria
     * completa em `/quem-somos/presidentes`.
     *
     * Os oito primeiros vieram das fotos de perfil do LinkedIn, baixadas e
     * convertidas para .webp (400px de lado, ou o tamanho original quando
     * menor que isso). Ficam versionados aqui de propósito: as URLs do
     * `media.licdn.com` são assinadas e expiram em semanas — apontar para elas
     * deixaria a galeria sem rosto sozinha.
     */
    presidenteMatheus: "/assets/paginas/quem-somos/presidente-matheus.webp",
    presidenteCristina: "/assets/paginas/quem-somos/presidente-cristina.webp",
    presidenteGino: "/assets/paginas/quem-somos/presidente-gino.webp",
    presidenteNathalia: "/assets/paginas/quem-somos/presidente-nathalia.webp",
    presidenteJose: "/assets/paginas/quem-somos/presidente-jose.webp",
    presidenteFrancisco: "/assets/paginas/quem-somos/presidente-francisco.webp",
    presidenteMarcelo: "/assets/paginas/quem-somos/presidente-marcelo.webp",
    presidenteGiuseppe: "/assets/paginas/quem-somos/presidente-giuseppe.webp",
    presidenteRodrigo: "/assets/paginas/quem-somos/presidente-rodrigo.webp",
    presidenteYuri: "/assets/paginas/quem-somos/presidente-yuri.webp",
    presidenteMargareth: "/assets/paginas/quem-somos/presidente-margareth.webp",
    depoimentoAna: "/assets/paginas/quem-somos/depoimento-ana.webp",
    depoimentoLucas: "/assets/paginas/quem-somos/depoimento-lucas.webp",
    depoimentoCamila: "/assets/paginas/quem-somos/depoimento-camila.webp",
  },

  voluntariado: {
    /**
     * Time do capítulo no palco do PMI-DF Summit 2026, em "O que é ser
     * voluntário". Substituiu a estrela decorativa: a seção fala de pessoas, e
     * uma foto delas diz mais que uma forma geométrica. O `estrela.webp`
     * continua na pasta, sem uso.
     *
     * Sem recorte — é a foto inteira, só redimensionada. A mesma imagem
     * aparece em Quem Somos, lá em recorte 2:3 por causa da moldura em
     * cápsula (`quemSomos.voluntarios`).
     */
    voluntarios: "/assets/paginas/voluntariado/time-summit.webp",
  },

  /**
   * Imagens das notícias em `/noticias`, uma chave por item (o nome do
   * arquivo é o `id` da notícia). 1200 × 675, 16:9, já comprimidas.
   *
   * Sempre baixadas para o repositório, nunca apontando para o site de
   * origem: pelo mesmo motivo das fotos do LinkedIn acima, URLs de terceiros
   * mudam ou expiram, e o card ficaria sem imagem sozinho. Notícia sem chave
   * aqui usa a capa gerada pela categoria.
   */
  noticias: {
    /*
     * Release do PMI-DF Summit 2026 (novembro de 2026). Fotos tiradas do .docx
     * original, em 2000 px no lado maior — o PDF do release trazia versões
     * reduzidas. Card e OG são recortes da foto das lideranças, puxados para
     * cima para o painel "PMI-DF SUMMIT 2026" entrar inteiro.
     */
    summit2026Lideranca: "/assets/paginas/noticias/summit-2026-lideranca.webp",
    summit2026TrilhaGoverno: "/assets/paginas/noticias/summit-2026-trilha-governo.webp",
    /** 1200 × 675, para os cards da listagem. */
    summit2026Card: "/assets/paginas/noticias/summit-2026-card.webp",
    /** 1200 × 630 em JPEG: WhatsApp e LinkedIn nem sempre leem webp. */
    summit2026Og: "/assets/paginas/noticias/summit-2026-og.jpg",
    summit2026Release: "/assets/paginas/noticias/release-pmi-df-summit-2026.pdf",
  },

  /** Artes exclusivas do Student Club. */
  studentClub: {
    /**
     * Estudantes do clube em um encontro presencial (foto de dez/2026). Foto
     * inteira, 4:3, sem recorte: em 16:9 cortaria cabeças ou os pés de quem
     * está sentado.
     */
    estudantes: "/assets/paginas/student-club/estudantes.webp",

    /**
     * Retratos dos depoimentos, vindos das fotos de perfil do LinkedIn e
     * versionados aqui: as URLs do `media.licdn.com` são assinadas e expiram
     * em semanas.
     *
     * A de Ludmilla Sophia é um `framedphoto`: traz a moldura "#OPENTOWORK"
     * queimada na imagem, e vai sem recorte porque essa moldura é desenhada
     * para o recorte circular — é assim que ela aparece no LinkedIn. Quando o
     * aviso sair do perfil dela, basta trocar pela URL de `displayphoto`.
     */
    depoimentoHugo: "/assets/paginas/student-club/depoimento-hugo.webp",
    depoimentoLudmilla: "/assets/paginas/student-club/depoimento-ludmilla.webp",
    depoimentoAna: "/assets/paginas/student-club/depoimento-ana.webp",
    depoimentoJulia: "/assets/paginas/student-club/depoimento-julia.webp",
  },
} as const;
