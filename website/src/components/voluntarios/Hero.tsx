import { Avatar } from "@/components/ui/Avatar";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { COR_SECAO } from "@/components/voluntarios/partes";
import { HERO, TODAS_AS_PESSOAS, TOTAIS, TOTAL_PESSOAS } from "@/content/voluntarios";

/**
 * Dobra inicial: o título e um mosaico com todos os rostos da equipe.
 *
 * O mosaico é decorativo (`aria-hidden`): os mesmos nomes aparecem, com
 * cargo, nas seções logo abaixo. O anel de cada retrato tem a cor da seção da
 * pessoa — a legenda ao pé do mosaico é a mesma do organograma.
 *
 * Os tamanhos e deslocamentos ciclam por uma sequência fixa, não aleatória:
 * o HTML do servidor e o do navegador precisam sair iguais.
 */
const TAMANHOS = [68, 48, 58, 44, 74, 52, 46, 62];
const DESLOCAMENTOS = [0, 14, -8, 6, -14, 10, -4, 12];

const LEGENDA = [
  { rotulo: "Diretoria", cor: COR_SECAO.diretoria },
  { rotulo: "Conselho", cor: COR_SECAO.conselho },
  { rotulo: "Comitê de Governo", cor: COR_SECAO["comite-de-governo"] },
];

const NUMEROS = [
  { valor: TOTAL_PESSOAS, legenda: "pessoas na equipe" },
  { valor: TOTAIS.areas, legenda: "áreas na diretoria" },
  { valor: TOTAIS.vagas, legenda: "vagas abertas", destaque: true },
];

export function Hero() {
  /** No celular, uma pilha de rostos sobrepostos no lugar do mosaico inteiro. */
  const pilha = TODAS_AS_PESSOAS.slice(0, 8);
  const restantes = TODAS_AS_PESSOAS.length - pilha.length;

  return (
    <section className="relative overflow-hidden bg-[#1F0942] pb-16 pt-12 lg:pb-20 lg:pt-16">
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_40%,rgba(91,43,130,0.6)_0%,transparent_60%)]"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full bg-[#FF610F] opacity-90 lg:-left-32 lg:-top-32 lg:right-auto lg:h-72 lg:w-72"
      />

      <Container
        gutter="amplo"
        className="relative z-10 grid items-center gap-12 lg:grid-cols-[1fr_minmax(0,560px)] lg:gap-16"
      >
        <div>
          <Eyebrow className="text-[#05BFE0]">{HERO.eyebrow}</Eyebrow>
          <h1 className="mt-4 font-[family-name:var(--font-titulo)] text-[40px] font-extrabold leading-[1.05] text-white md:text-[52px] lg:text-[64px]">
            {HERO.titulo}
          </h1>
          <p className="mt-5 max-w-[560px] text-[17px] leading-relaxed text-white/75 lg:text-[19px]">
            {HERO.subtitulo}
          </p>

          {/* Pilha de rostos — só no celular. */}
          <div aria-hidden className="mt-8 flex items-center lg:hidden">
            {pilha.map(({ pessoa, secao }, indice) => (
              <span
                key={pessoa.nome}
                className={`rounded-full p-[2px] ${indice > 0 ? "-ml-3" : ""}`}
                style={{ background: COR_SECAO[secao] }}
              >
                <Avatar nome={pessoa.nome} foto={pessoa.foto} tamanho={44} />
              </span>
            ))}
            <span className="-ml-3 flex h-12 w-12 items-center justify-center rounded-full border-2 border-white/30 bg-[#1F0942] text-[13px] font-bold text-white">
              +{restantes}
            </span>
          </div>

          <dl className="mt-10 grid max-w-[560px] grid-cols-3 gap-4 border-t border-white/15 pt-8">
            {NUMEROS.map((numero) => (
              <div key={numero.legenda}>
                <dt className="sr-only">{numero.legenda}</dt>
                <dd>
                  <span
                    className={`block font-[family-name:var(--font-titulo)] text-[34px] font-extrabold leading-none lg:text-[44px] ${
                      numero.destaque ? "text-[#FF610F]" : "text-white"
                    }`}
                  >
                    {numero.valor}
                  </span>
                  <span aria-hidden className="mt-2 block text-[13px] leading-snug text-white/70 lg:text-[14px]">
                    {numero.legenda}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Mosaico — só no desktop. */}
        <div aria-hidden className="hidden lg:block">
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-4">
            {TODAS_AS_PESSOAS.map(({ pessoa, secao }, indice) => (
              <span
                key={pessoa.nome}
                className="rounded-full p-[3px]"
                style={{
                  background: COR_SECAO[secao],
                  transform: `translateY(${DESLOCAMENTOS[indice % DESLOCAMENTOS.length]}px)`,
                }}
              >
                <Avatar
                  nome={pessoa.nome}
                  foto={pessoa.foto}
                  tamanho={TAMANHOS[indice % TAMANHOS.length]}
                 
                />
              </span>
            ))}
          </div>

          <ul className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2">
            {LEGENDA.map((item) => (
              <li key={item.rotulo} className="flex items-center gap-2 text-[13px] text-white/75">
                <span className="h-3 w-3 rounded-full" style={{ background: item.cor }} />
                {item.rotulo}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
