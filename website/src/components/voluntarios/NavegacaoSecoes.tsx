"use client";

import { useEffect, useState } from "react";

import { Container } from "@/components/ui/Container";
import { COR_SECAO } from "@/components/voluntarios/partes";
import type { SecaoId } from "@/content/voluntarios";
import { cn } from "@/lib/utils";

/**
 * Barra fixa com uma pílula por seção e o total de pessoas em cada uma.
 *
 * Fica colada logo abaixo do Header (72px no celular, 95px no desktop — as
 * alturas de `layout/Header.tsx`). A seção que está no meio da tela acende
 * sua pílula, observada por `IntersectionObserver`: a faixa de observação é
 * o miolo da viewport, então só uma seção é "a atual" por vez.
 *
 * As seções chegam por prop, e não importadas do conteúdo, para o pacote do
 * navegador não carregar a lista inteira de pessoas só para três rótulos.
 *
 * São links de âncora comuns: funcionam sem JavaScript, e o `aria-current`
 * diz ao leitor de tela qual seção está à vista.
 */
export function NavegacaoSecoes({
  secoes,
}: {
  secoes: { id: SecaoId; rotulo: string; total: number }[];
}) {
  const [atual, setAtual] = useState<SecaoId>(secoes[0].id);

  useEffect(() => {
    const observador = new IntersectionObserver(
      (entradas) => {
        for (const entrada of entradas) {
          if (entrada.isIntersecting) setAtual(entrada.target.id as SecaoId);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );

    for (const secao of secoes) {
      const alvo = document.getElementById(secao.id);
      if (alvo) observador.observe(alvo);
    }

    return () => observador.disconnect();
  }, [secoes]);

  return (
    <nav
      aria-label="Seções da equipe"
      className="sticky top-[72px] z-40 border-b border-[#200F3B]/10 bg-[#F8F5F0]/90 backdrop-blur lg:top-[95px]"
    >
      <Container gutter="amplo">
        <ul className="-mx-5 flex gap-2 overflow-x-auto px-5 py-3 [scrollbar-width:none] md:mx-0 md:px-0 [&::-webkit-scrollbar]:hidden">
          {secoes.map((secao) => {
            const ativa = secao.id === atual;
            return (
              <li key={secao.id} className="shrink-0">
                <a
                  href={`#${secao.id}`}
                  aria-current={ativa ? "true" : undefined}
                  className={cn(
                    // `relative`: segura os `sr-only` (absolutos) dentro do link.
                    // Sem isso eles se ancoram no <nav> sticky, escapam do
                    // corte da lista rolável e alargam a página no celular.
                    "relative flex items-center gap-2 rounded-full border px-4 py-2 text-[14px] font-semibold transition",
                    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F17A8]",
                    ativa
                      ? "border-[#1F0942] bg-[#1F0942] text-white"
                      : "border-[#200F3B]/15 bg-white text-[#200F3B] hover:border-[#200F3B]/40",
                  )}
                >
                  <span
                    aria-hidden
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ background: COR_SECAO[secao.id] }}
                  />
                  {secao.rotulo}
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 text-[12px] font-bold",
                      ativa ? "bg-white/15 text-white" : "bg-[#F8F5F0] text-[#5C546E]",
                    )}
                  >
                    <span className="sr-only">: </span>
                    {secao.total}
                    <span className="sr-only"> pessoas</span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </Container>
    </nav>
  );
}
