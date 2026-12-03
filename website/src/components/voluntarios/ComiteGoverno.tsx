import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { TituloSecao } from "@/components/ui/TituloSecao";
import { COR_SECAO, LinkLinkedin, Retrato } from "@/components/voluntarios/partes";
import {
  COMITE_INSTITUICOES,
  COMITE_INTRO,
  COMITE_LIDERANCA,
  COMITE_MEMBROS,
} from "@/content/voluntarios";
import type { MembroComiteGoverno } from "@/types";

/**
 * Comitê de Governo: a liderança, as instituições representadas e, abaixo,
 * todos os membros num só grid.
 *
 * O que dá identidade a este comitê é a diversidade de órgãos — por isso as
 * instituições vêm antes da lista de pessoas. Siglas ganham `<abbr>` com o
 * nome por extenso.
 */
const COR = COR_SECAO["comite-de-governo"];

/** Nome por extenso de cada sigla, tirado dos próprios membros. */
const NOME_POR_ORGAO = new Map(
  COMITE_MEMBROS.filter((membro) => membro.orgaoNome).map((membro) => [
    membro.orgao,
    membro.orgaoNome!,
  ]),
);

function Orgao({ sigla }: { sigla: string }) {
  const nome = NOME_POR_ORGAO.get(sigla);
  return nome ? (
    <abbr title={nome} className="no-underline">
      {sigla}
    </abbr>
  ) : (
    <>{sigla}</>
  );
}

function CardMembro({ membro }: { membro: MembroComiteGoverno }) {
  return (
    <li className="flex h-full flex-col rounded-[18px] bg-white p-5 shadow-[0_2px_10px_rgba(32,15,59,0.07)]">
      <div className="flex items-start gap-4">
        <Retrato pessoa={membro} tamanho={52} cor={COR} />
        <div className="min-w-0 flex-1">
          <p className="text-[16px] font-bold leading-tight text-[#200F3B]">{membro.nome}</p>
          {membro.cargo && (
            <p className="mt-1 text-[13px] leading-snug text-[#5C546E]">{membro.cargo}</p>
          )}
        </div>
        <LinkLinkedin pessoa={membro} />
      </div>

      <p className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#200F3B]/8 pt-4 text-[12px]">
        <span className="rounded-full bg-[#B3261E]/10 px-2.5 py-1 font-semibold text-[#B3261E]">
          <Orgao sigla={membro.orgao} />
        </span>
        <span className="text-[#5C546E]">{membro.poder}</span>
      </p>
    </li>
  );
}

export function ComiteGoverno() {
  const lideranca = COMITE_LIDERANCA.pessoa;

  return (
    <section
      id="comite-de-governo"
      className="scroll-mt-[150px] bg-[#F8F5F0] py-16 lg:scroll-mt-[175px] lg:py-24"
    >
      <Container gutter="amplo">
        <Eyebrow className="text-[#B3261E]">{COMITE_INTRO.eyebrow}</Eyebrow>
        <TituloSecao className="mt-4 font-[family-name:var(--font-titulo)] font-extrabold leading-[1.15] text-[#200F3B]">
          {COMITE_INTRO.titulo}
        </TituloSecao>
        <p className="mt-4 max-w-[760px] text-[16px] leading-relaxed text-[#5C546E] lg:text-[18px]">
          {COMITE_INTRO.descricao}
        </p>

        <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,420px)_1fr]">
          {lideranca && (
            <div className="relative flex flex-col justify-center overflow-hidden rounded-[24px] bg-[linear-gradient(125deg,#841E04_0%,#B3261E_100%)] p-7 text-white lg:p-8">
              <span
                aria-hidden
                className="pointer-events-none absolute -bottom-14 -right-10 h-40 w-40 rounded-full bg-[#FF610F]/35"
              />
              <div className="relative flex items-center gap-5">
                <Retrato pessoa={lideranca} tamanho={84} cor="rgba(255,255,255,0.85)" />
                <div className="min-w-0 flex-1">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-white/75">
                    {COMITE_LIDERANCA.cargo}
                  </p>
                  <p className="mt-1 font-[family-name:var(--font-titulo)] text-[24px] font-extrabold leading-tight">
                    {lideranca.nome}
                  </p>
                </div>
                <LinkLinkedin pessoa={lideranca} sobreFundoEscuro />
              </div>
            </div>
          )}

          <div className="rounded-[24px] bg-white p-7 shadow-[0_2px_10px_rgba(32,15,59,0.07)] lg:p-8">
            <h3 className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#5C546E]">
              Instituições representadas
            </h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {COMITE_INSTITUICOES.map((orgao) => (
                <li
                  key={orgao}
                  className="flex items-center gap-2 rounded-full border border-[#200F3B]/12 px-3 py-1.5 text-[13px] font-semibold text-[#200F3B]"
                >
                  <span aria-hidden className="h-2 w-2 rounded-full bg-[#B3261E]" />
                  <Orgao sigla={orgao} />
                </li>
              ))}
            </ul>
          </div>
        </div>

        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {COMITE_MEMBROS.map((membro) => (
            <CardMembro key={membro.nome} membro={membro} />
          ))}
        </ul>
      </Container>
    </section>
  );
}
