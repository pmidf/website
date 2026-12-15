# Assets

Tudo que é servido como arquivo estático (imagens, logos, ícones) mora aqui. Os caminhos são
referenciados **exclusivamente** por [`src/content/assets.ts`](../../src/content/assets.ts) —
nenhum componente escreve caminho na mão. Renomeou um arquivo? Edite lá e o TypeScript aponta
quem quebrou.

## Como a pasta é organizada

A divisão é por **alcance**, não por página: o que se repete no site fica na raiz temática, o que
é exclusivo de uma rota fica em `paginas/<rota>/`. É o que evita a mesma forma geométrica ser
duplicada em cinco pastas quando Sobre, Eventos e InCompany entrarem.

```
public/assets/
├── marca/              identidade — vale para o site inteiro
│   └── logo-pmidf.webp         193 × 75 · lockup padrão (texto escuro), fundo claro
├── formas/             geometria do design system, reaproveitável entre páginas
│   ├── losangos-laranja.webp   379 × 713 · banner de certificações  ("Group 11")
│   ├── triangulo-roxo.webp     143 × 124 · card Filiação (home)     ("Polygon 1")
│   ├── pentagono-azul.webp     147 × 143 · card Student Club        ("Rectangle 43")
│   ├── circulo-laranja.webp    138 × 138 · card Voluntariado        ("Ellipse 1")
│   ├── capsula-gradiente.webp 1190 × 470 · fundo do bloco InCompany ("Dark Gradient 8")
│   ├── circulo-ciano.webp      361 × 361 · "Por que se filiar"      ("Ellipse 21845")
│   ├── triangulo-laranja.webp  385 × 437 · "Por que se filiar"      ("Polygon 16")
│   └── pentagono-roxo.webp     440 × 428 · "Por que se filiar"      ("Rectangle 44")
├── mantenedores/       logos de parceiros
│   ├── brb-lab.webp            186 × 161
│   ├── brisk.webp              236 × 80
│   └── smartkanvas.webp        314 × 89
└── paginas/            artes exclusivas de uma rota
    ├── home/
    │   ├── hero-fundo.webp    1280 × 567 · fundo full-bleed do Hero
    │   └── hero-brasilia.webp  471 × 450 · foto de Brasília, recorte arredondado
    ├── eventos/
    │   └── banner.webp        1115 × 396 · fundo do "Evento em destaque"
    ├── dgpis-2026/            retratos dos palestrantes (LinkedIn) e logos do 5º DGPIS
    │   ├── logo-pmi.webp                481 × 144 · Realização
    │   ├── logo-pmwb.webp               108 × 29 · Realização, falta versão maior
    │   ├── logo-pmief.webp              398 × 108 · Realização
    │   ├── logo-instituto-bancorbras.webp 649 × 192 · Parceiros institucionais (site do instituto)
    │   ├── logo-abrace.webp             403 × 108 · Parceiros institucionais
    │   ├── matheus-rocha.webp           400 × 400
    │   ├── ana-lima.webp                400 × 400 · borda transparente aparada
    │   ├── cristina-duarte.webp         400 × 400
    │   ├── claudio-roberto.webp         400 × 400 · faixa clara da base aparada
    │   ├── nathalia-tatagiba.webp       200 × 200 · original já era 200px
    │   ├── dani-estevam.webp            400 × 400
    │   ├── lucas-ramalho-maciel.webp    400 × 400
    │   ├── erik-ferraz.webp             200 × 200 · original já era 200px
    │   ├── flavio-almeida-batista.webp  400 × 400 · fundo transparente
    │   ├── ricardo-assis.webp           400 × 400
    │   ├── thalyta-cabral.webp          400 × 400 · borda transparente aparada
    │   ├── larissa-sampaio.webp         400 × 400
    │   ├── dalton-leca.webp             400 × 400
    │   ├── romulo-santos.webp           200 × 200 · original já era 200px
    │   ├── karen-calixto.webp           400 × 400
    │   ├── maria-claudia-nunes.webp     400 × 400
    │   └── david-borges.webp            400 × 400 · borda transparente aparada
    ├── voluntarios/           retratos da página Nossa equipe (LinkedIn), todos 200 × 200
    │   ├── matheus-rocha.webp                      Diretoria · Presidente
    │   ├── ana-lima.webp                           Diretoria · Vice-presidente
    │   ├── cristina-duarte.webp                    Diretoria · Administração
    │   ├── vitor-feijo.webp                        Diretoria · Comunicação e TI
    │   ├── luiz-clemencio.webp                     Diretoria · Engajamento
    │   ├── andre-luiz.webp                         Diretoria · Engajamento
    │   ├── renata-marra.webp                       Diretoria · Eventos · moldura de 1px aparada
    │   ├── ricardo-andre.webp                      Diretoria · Certificação
    │   ├── lucelino-de-sousa.webp                  Diretoria · Certificação · recortada por dentro do círculo original
    │   ├── ana-sometes.webp                        Diretoria · Student Club
    │   ├── hugo-de-melo.webp                       Diretoria · Student Club
    │   ├── lilian-campos.webp                      Comitê de Governo · liderança
    │   ├── regina-de-lima-cavalcante.webp          Comitê de Governo
    │   ├── thaciana-cerqueira.webp                 Comitê de Governo
    │   ├── rita-sousa.webp                         Comitê de Governo
    │   ├── margareth-fabiola-santos-carneiro.webp  Comitê de Governo
    │   ├── erica-quintela-smith.webp               Comitê de Governo
    │   ├── antonio-henrique-duarte.webp            Comitê de Governo · recortado no rosto
    │   ├── patricia-baldez-americo-minervino.webp  Comitê de Governo
    │   ├── luciana-muniz-costa.webp                Comitê de Governo
    │   ├── tiago-chaves-oliveira.webp              Comitê de Governo
    │   ├── juliana-sousa-nogueira.webp             Comitê de Governo
    │   ├── rodrigo-teruya.webp                     Comitê de Governo
    │   └── michel-camelo.webp                      Comitê de Governo
    ├── filiacao/
    │   └── foto-evento.webp    572 × 572 · foto recortada em círculo, repetida em 3 seções
    └── voluntariado/
        └── estrela.webp        517 × 501 · decorativa em "O que é ser voluntário" ("Star 1")
```

Entre parênteses, o nome original do export do Figma. Atenção: `Polygon 1` e `Polygon 16` são
**triângulos**, `Rectangle 43` e `Rectangle 44` são **pentágonos** — os nomes das ferramentas do
Figma não descrevem as formas finais, por isso o repositório usa nomes pelo que a arte é.

## O que ainda falta

- `marca/logo-pmidf-branco.webp` — o lockup entregue é azul-escuro e some no fundo roxo do Hero
  da home. Enquanto não chega, o Hero renderiza o título como texto branco (ver `home/Hero.tsx`).
- `paginas/filiacao/cta-ondas.webp` — arte de ondas sobre o roxo do CTA final da Filiação. Sem
  ela a seção usa fundo sólido; ver o comentário em `filiacao/CtaFinal.tsx` para reativar.

Nenhuma outra imagem referenciada pelo código está faltando: o site não tem mais 404 de asset.

## Ícones não moram aqui

Ícones de interface e de redes sociais vêm do pacote [`react-icons`](https://react-icons.github.io/react-icons/),
declarados em [`src/content/navegacao.ts`](../../src/content/navegacao.ts) — não são arquivos em
`public/`. Ganhos: as marcas ficam atualizadas por quem mantém o conjunto, o glifo herda a cor do
texto via `currentColor` (hover e foco funcionam sem trocar de arquivo) e o SVG é embutido no HTML,
sem requisição extra.

Só desça um ícone para cá se ele for arte exclusiva do PMI-DF, sem equivalente na biblioteca.

Página nova = pasta nova em `paginas/` **e** uma chave nova em `src/content/assets.ts`. Formas,
ícones e marca não se duplicam: são importados de onde já estão.

## Regras de nomenclatura

- **kebab-case, sem acento, sem espaço** — `logo-pmidf-branco.svg`, nunca `Logo PMI (branco).svg`.
- **Descreve o que é, não onde está** — `triangulo-roxo.svg` sobrevive a um redesign da home;
  `deco-card-1.svg` não.
- **Variante como sufixo** — `-branco`, `-mono`, `-2x`.

## Comprima antes de commitar

Os PNG que saem do Figma são grandes demais para um site sem otimizador em runtime — o export
inicial destes 11 arquivos somava **2,2 MB**. Convertidos para WebP (`sharp`, qualidade 82 em
fotos/gradientes e 90 em arte chapada com alpha), foram para **137 KB**, sem diferença visível.

O gradiente do InCompany sozinho caiu de 830 KB para 21 KB. Rode a mesma conversão em todo
bitmap novo — Squoosh no navegador resolve, ou `sharp` que já vem instalado com o Next.

Duas exceções que valem SVG em vez de WebP: os ícones das redes e, se o Figma exportar,
as formas geométricas — são vetor puro e ficariam com uma fração do peso, nítidas em qualquer
densidade de tela.

## ⚠️ Trocou o arquivo? Confira a proporção

`next/image` exige `width`/`height`, e o navegador deriva a altura renderizada **dessa proporção**,
não do arquivo. Substituir uma arte por outra de proporção diferente sem atualizar os números
espreme a imagem.

Os números vivem em dois lugares:

- formas dos cards → `deco.largura` / `deco.altura` em [`src/content/home.ts`](../../src/content/home.ts)
- logos de mantenedor → `w` / `h` em `MANTENEDORES`, mesmo arquivo
- lockup da marca → `width`/`height` no `<Image>` do Header e do Rodapé (hoje `193 × 75`)

## Sem otimização automática

`next.config.ts` usa `output: "export"` + `images.unoptimized: true` — o otimizador do Next exige
servidor Node, que a hospedagem Apache não tem. Consequência: **o arquivo vai para o navegador
exatamente como está aqui**, sem resize, sem conversão de formato, sem `srcset`. É por isso que a
compressão acima é manual e obrigatória.

Ícones SVG são renderizados por `next/image`, ou seja, dentro de um `<img>` — `currentColor` **não**
funciona. Exporte cada ícone já na cor final.

O `hero-fundo.webp` veio em 1280px de largura, mas é usado full-bleed (`sizes="100vw"`): em
monitores acima disso ele é esticado. Como é um gradiente difuso, o borrão é imperceptível — se
o fundo ganhar detalhe algum dia, exporte em 2560px.
