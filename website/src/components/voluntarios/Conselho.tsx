import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { TituloSecao } from "@/components/ui/TituloSecao";
import {
  COR_ELEITA,
  COR_SECAO,
  LinkLinkedin,
  Retrato,
  SeloEleita,
} from "@/components/voluntarios/partes";
import { CONSELHO_INTRO, CONSELHOS } from "@/content/voluntarios";

/**
 * Os dois conselhos, lado a lado, no laranja da legenda do organograma.
 *
 * Cada card abre com o nome do conselho e o papel dele, e lista os membros
 * em linhas — o mesmo ritmo das áreas da Diretoria. Posição eleita ganha
 * anel roxo e selo, como no resto da página.
 */
export function Conselho() {
  return (
    <section
      id="conselho"
      className="scroll-mt-[150px] bg-white py-16 lg:scroll-mt-[175px] lg:py-24"
    >
      <Container gutter="amplo">
        <Eyebrow>{CONSELHO_INTRO.eyebrow}</Eyebrow>
        <TituloSecao className="mt-4 font-[family-name:var(--font-titulo)] font-extrabold leading-[1.15] text-[#200F3B]">
          {CONSELHO_INTRO.titulo}
        </TituloSecao>
        <p className="mt-4 max-w-[760px] text-[16px] leading-relaxed text-[#5C546E] lg:text-[18px]">
          {CONSELHO_INTRO.descricao}
        </p>

        <ul className="mt-10 grid gap-6 md:grid-cols-2">
          {CONSELHOS.map((conselho) => (
            <li
              key={conselho.nome}
              className="relative overflow-hidden rounded-[24px] bg-[#F8F5F0] p-7 lg:p-9"
            >
              <span
                aria-hidden
                className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#FF610F]/12"
              />

              <div className="relative">
                <p className="inline-flex rounded-full border border-[#FF610F]/50 px-3 py-1 text-[13px] font-semibold text-[#992905]">
                  {conselho.membros.length} {conselho.membros.length === 1 ? "membro" : "membros"}
                </p>
                <h3 className="mt-3 font-[family-name:var(--font-titulo)] text-[22px] font-extrabold leading-tight text-[#200F3B] lg:text-[26px]">
                  {conselho.nome}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[#5C546E]">
                  {conselho.descricao}
                </p>
              </div>

              <ul className="relative mt-6 divide-y divide-[#200F3B]/8 border-t border-[#200F3B]/8">
                {conselho.membros.map((membro) => (
                  <li key={membro.nome} className="flex items-center gap-4 py-4 last:pb-0">
                    <Retrato
                      pessoa={membro}
                      tamanho={56}
                      cor={membro.eleita ? COR_ELEITA : COR_SECAO.conselho}
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-[17px] font-bold leading-tight text-[#200F3B]">
                        {membro.nome}
                      </p>
                      {membro.eleita && <SeloEleita className="mt-1.5" />}
                    </div>
                    <LinkLinkedin pessoa={membro} />
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
