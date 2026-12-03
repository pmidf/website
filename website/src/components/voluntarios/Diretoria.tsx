import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { TituloSecao } from "@/components/ui/TituloSecao";
import {
  COR_ELEITA,
  COR_SECAO,
  COR_STUDENT_CLUB,
  LinhaPosicao,
  LinkLinkedin,
  Retrato,
  SeloEleita,
} from "@/components/voluntarios/partes";
import { AREAS, DIRETORIA_INTRO, EXECUTIVA, TOTAIS } from "@/content/voluntarios";
import { cn } from "@/lib/utils";
import type { AreaDiretoria } from "@/types";

/**
 * Diretoria em forma de organograma.
 *
 * No topo, a presidência. Abaixo, um "tronco" leva às áreas — cada card é uma
 * coluna da arte do organograma: a diretoria da área no alto e os adjuntos
 * pendurados numa linha vertical, como num organograma de verdade.
 *
 * Só aparece quem está na equipe. Área sem diretor lista os adjuntos direto,
 * sem a linha vertical (ela sairia de um retrato que não existe); área sem
 * adjuntos fica só com a diretoria.
 */
function CardArea({ area }: { area: AreaDiretoria }) {
  const cor = area.studentClub ? COR_STUDENT_CLUB : COR_SECAO.diretoria;
  const rotuloAdjuntos = area.rotuloAdjuntos ?? "Diretoria adjunta";

  return (
    <li className="flex flex-col overflow-hidden rounded-[20px] bg-white shadow-[0_2px_10px_rgba(32,15,59,0.08)]">
      <span aria-hidden className="block h-1.5" style={{ background: cor }} />

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-[family-name:var(--font-titulo)] text-[19px] font-extrabold leading-tight text-[#200F3B]">
          {area.nome}
        </h3>

        {area.diretoria && (
          <div className="mt-5">
            <LinhaPosicao posicao={area.diretoria} tamanho={60} cor={cor} />
          </div>
        )}

        {area.adjuntos.length > 0 && (
          <>
            <p
              className={cn(
                "text-[11px] font-semibold uppercase tracking-[0.1em] text-[#5C546E]",
                area.diretoria ? "mt-6" : "mt-5",
              )}
            >
              {rotuloAdjuntos}
            </p>

            {area.diretoria ? (
              // A linha vertical sai do centro do retrato da diretoria (60px +
              // anel → ~33px) e cada adjunto ganha um traço horizontal até ela.
              <ul className="relative ml-[33px] mt-3 flex flex-col gap-4 border-l-2 border-[#200F3B]/12 pl-5">
                {area.adjuntos.map((posicao) => (
                  <li
                    key={posicao.cargo}
                    className="relative before:absolute before:-left-5 before:top-1/2 before:h-0.5 before:w-4 before:bg-[#200F3B]/12"
                  >
                    <LinhaPosicao posicao={posicao} tamanho={44} cor={cor} />
                  </li>
                ))}
              </ul>
            ) : (
              <ul className="mt-3 flex flex-col gap-4">
                {area.adjuntos.map((posicao) => (
                  <li key={posicao.cargo}>
                    <LinhaPosicao posicao={posicao} tamanho={60} cor={cor} />
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </div>
    </li>
  );
}

export function Diretoria() {
  return (
    <section
      id="diretoria"
      className="scroll-mt-[150px] bg-[#F8F5F0] py-16 lg:scroll-mt-[175px] lg:py-24"
    >
      <Container gutter="amplo">
        <Eyebrow className="text-[#4F17A8]">{DIRETORIA_INTRO.eyebrow}</Eyebrow>
        <TituloSecao className="mt-4 font-[family-name:var(--font-titulo)] font-extrabold leading-[1.15] text-[#200F3B]">
          {DIRETORIA_INTRO.titulo}
        </TituloSecao>
        <p className="mt-4 max-w-[760px] text-[16px] leading-relaxed text-[#5C546E] lg:text-[18px]">
          {DIRETORIA_INTRO.descricao}
        </p>

        {/* Presidência */}
        <ul className="mx-auto mt-12 grid max-w-[880px] gap-5 md:grid-cols-2">
          {EXECUTIVA.map((posicao) => (
            <li
              key={posicao.cargo}
              className="relative flex items-center gap-5 overflow-hidden rounded-[24px] bg-white p-6 shadow-[0_4px_18px_rgba(32,15,59,0.1)] ring-2 ring-[#4F17A8]/15 lg:p-7"
            >
              <span
                aria-hidden
                className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[#4F17A8]/8"
              />
              <Retrato pessoa={posicao.pessoa} tamanho={96} cor={COR_ELEITA} />
              <div className="relative min-w-0 flex-1">
                {posicao.eleita && <SeloEleita />}
                <p className="mt-2 font-[family-name:var(--font-titulo)] text-[22px] font-extrabold leading-tight text-[#200F3B] lg:text-[26px]">
                  {posicao.pessoa.nome}
                </p>
                <p className="mt-1 text-[15px] text-[#5C546E]">{posicao.cargo}</p>
              </div>
              <LinkLinkedin pessoa={posicao.pessoa} />
            </li>
          ))}
        </ul>

        {/* Tronco do organograma: da presidência às áreas. */}
        <div aria-hidden className="flex flex-col items-center">
          <span className="h-10 w-0.5 bg-[#200F3B]/15" />
          <span className="h-0.5 w-full max-w-[880px] bg-[#200F3B]/15" />
          <span className="h-6 w-0.5 bg-[#200F3B]/15" />
        </div>

        <h3 className="text-[20px] font-bold text-[#200F3B] lg:text-[22px]">
          {TOTAIS.areas} áreas
        </h3>

        <ul className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {AREAS.map((area) => (
            <CardArea key={area.nome} area={area} />
          ))}
        </ul>
      </Container>
    </section>
  );
}
