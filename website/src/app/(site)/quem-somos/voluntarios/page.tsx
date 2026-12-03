import type { Metadata } from "next";

import {
  ComiteGoverno,
  Conselho,
  CtaFinal,
  Diretoria,
  Hero,
  NavegacaoSecoes,
} from "@/components/voluntarios";
import { SECOES } from "@/content/voluntarios";
import { archivoTitulo as archivo, interCorpo as inter } from "@/styles/fontes";

export const metadata: Metadata = {
  title: "Nossa equipe",
  description:
    "Conheça a diretoria, os conselhos e o Comitê de Governo do PMI Distrito Federal — os voluntários que conduzem o capítulo na gestão 2025-2026.",
  alternates: { canonical: "/quem-somos/voluntarios" },
};

/**
 * "Nossa equipe" — submenu de Sobre no Header e destino do botão da seção
 * Organograma em Quem Somos.
 *
 * Fica sob `/quem-somos/` porque é isso que ela é: um desdobramento da página
 * institucional. A URL continua `/voluntarios` (já indexada) mesmo com o nome
 * novo — ver `content/rotas.ts`.
 *
 * Não confundir com `/voluntariado`, que explica o programa e leva às vagas:
 * aqui são as pessoas; lá, o convite.
 *
 * Mesmas famílias e variáveis (título / corpo) de Eventos, DGPIS e Notícias.
 */
export default function NossaEquipePage() {
  return (
    <div
      className={`${archivo.variable} ${inter.variable} min-h-screen bg-[#F8F5F0] font-[family-name:var(--font-corpo)]`}
    >
      <Hero />
      <NavegacaoSecoes secoes={SECOES} />
      <Diretoria />
      <Conselho />
      <ComiteGoverno />
      <CtaFinal />
    </div>
  );
}
