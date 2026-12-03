import { FaArrowUpRightFromSquare } from "react-icons/fa6";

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
import { URL_VEP } from "@/content/voluntariado";
import { AREAS, DIRETORIA_INTRO, EXECUTIVA, TOTAIS } from "@/content/voluntarios";
import type { AreaDiretoria } from "@/types";

/**
 * Diretoria em forma de organograma.
 *
 * No topo, a presidência. Abaixo, um "tronco" leva às áreas — cada card é uma
 * coluna da arte do organograma: a diretoria da área no alto e os adjuntos
 * pendurados numa linha vertical, como num organograma de verdade.
 *
 * As vagas abertas ficam visíveis, mas mais discretas que as posições
 * ocupadas (traço pontilhado, texto esmaecido): mostram onde há lugar sem
 * competir com as pessoas.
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

        <div className="mt-5">
          <LinhaPosicao posicao={area.diretoria} contexto={area.nome} tamanho={60} cor={cor} />
        </div>

        <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#5C546E]">
          {rotuloAdjuntos}
        </p>

        {/* A linha vertical sai do centro do retrato da diretoria (60px + anel
            → ~33px) e cada adjunto ganha um traço horizontal até ela. */}
        <ul className="relative ml-[33px] mt-3 flex flex-col gap-4 border-l-2 border-[#200F3B]/12 pl-5">
          {area.adjuntos.map((posicao) => (
            <li
              key={posicao.cargo}
              className="relative before:absolute before:-left-5 before:top-1/2 before:h-0.5 before:w-4 before:bg-[#200F3B]/12"
            >
              <LinhaPosicao
                posicao={posicao}
                contexto={`${area.nome} (${rotuloAdjuntos.toLowerCase()})`}
                tamanho={44}
                cor={cor}
              />
            </li>
          ))}
        </ul>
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
          {EXECUTIVA.map(
            (posicao) =>
              posicao.pessoa && (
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
              ),
          )}
        </ul>

        {/* Tronco do organograma: da presidência às áreas. */}
        <div aria-hidden className="flex flex-col items-center">
          <span className="h-10 w-0.5 bg-[#200F3B]/15" />
          <span className="h-0.5 w-full max-w-[880px] bg-[#200F3B]/15" />
          <span className="h-6 w-0.5 bg-[#200F3B]/15" />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <h3 className="text-[20px] font-bold text-[#200F3B] lg:text-[22px]">
            {TOTAIS.areas} áreas
          </h3>
          <a
            href={URL_VEP}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-dashed border-[#4F17A8]/40 bg-white px-4 py-2 text-[14px] font-semibold text-[#4F17A8] transition hover:border-[#FF610F] hover:text-[#FF610F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F17A8]"
          >
            {TOTAIS.vagas} vagas abertas — candidate-se no VEP
            <FaArrowUpRightFromSquare aria-hidden className="h-3 w-3" />
          </a>
        </div>

        <ul className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {AREAS.map((area) => (
            <CardArea key={area.nome} area={area} />
          ))}
        </ul>
      </Container>
    </section>
  );
}
