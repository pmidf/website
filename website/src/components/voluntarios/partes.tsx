import { FaArrowUpRightFromSquare, FaLinkedinIn, FaPlus } from "react-icons/fa6";

import { Avatar } from "@/components/ui/Avatar";
import { URL_VEP } from "@/content/voluntariado";
import type { SecaoId } from "@/content/voluntarios";
import { cn } from "@/lib/utils";
import type { MembroEquipe, Posicao } from "@/types";

/**
 * Peças comuns às seções de "Nossa equipe".
 *
 * As cores seguem a legenda do organograma (Quem Somos), traduzida para a
 * paleta do site: ciano para a diretoria, laranja para os conselhos, vermelho
 * para os comitês, roxo para as posições eleitas e o azul-petróleo próprio do
 * Student Club. É a legenda que dá sentido às cores — quem viu o organograma
 * reconhece as mesmas famílias aqui.
 */
export const COR_SECAO: Record<SecaoId, string> = {
  diretoria: "#05BFE0",
  conselho: "#FF610F",
  "comite-de-governo": "#B3261E",
};

export const COR_ELEITA = "#4F17A8";
export const COR_STUDENT_CLUB = "#005C77";

/** Selo "Posição eleita" — o roxo da legenda do organograma. */
export function SeloEleita({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full bg-[#4F17A8] px-2.5 py-[3px] text-[11px] font-semibold uppercase tracking-[0.08em] text-white",
        className,
      )}
    >
      Posição eleita
    </span>
  );
}

/**
 * Botão redondo de LinkedIn, só quando a pessoa autorizou o link.
 *
 * `sobreFundoEscuro` inverte as cores (círculo branco, ícone azul): o azul
 * do LinkedIn sobre o vermelho do card da liderança do comitê briga e some.
 */
export function LinkLinkedin({
  pessoa,
  sobreFundoEscuro = false,
}: {
  pessoa: MembroEquipe;
  sobreFundoEscuro?: boolean;
}) {
  if (!pessoa.linkedin) return null;

  return (
    <a
      href={pessoa.linkedin}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`LinkedIn de ${pessoa.nome}`}
      className={cn(
        "flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition hover:brightness-110",
        "focus-visible:outline-2 focus-visible:outline-offset-2",
        sobreFundoEscuro
          ? "bg-white text-[#0A66C2] focus-visible:outline-white"
          : "bg-[#0A66C2] text-white focus-visible:outline-[#0A66C2]",
      )}
    >
      <FaLinkedinIn aria-hidden className="h-[14px] w-[14px]" />
    </a>
  );
}

/** Retrato com anel colorido — o anel é o que liga a pessoa à sua seção. */
export function Retrato({
  pessoa,
  tamanho,
  cor,
}: {
  pessoa: MembroEquipe;
  tamanho: number;
  cor: string;
}) {
  return (
    <span className="block shrink-0 rounded-full p-[3px]" style={{ background: cor }}>
      <span className="block rounded-full bg-white p-[2px]">
        <Avatar nome={pessoa.nome} foto={pessoa.foto} tamanho={tamanho} />
      </span>
    </span>
  );
}

/**
 * Uma linha do organograma: a pessoa que ocupa a posição, ou a vaga aberta.
 *
 * A vaga é um link para o VEP — o lugar vazio vira convite. O nome acessível
 * diz qual é a vaga, porque "Candidatar-se" repetido catorze vezes não
 * distingue uma da outra para quem navega por lista de links.
 */
export function LinhaPosicao({
  posicao,
  contexto,
  tamanho,
  cor,
}: {
  posicao: Posicao;
  /** Onde a posição fica ("Governança — Diretoria adjunta"), para o nome acessível da vaga. */
  contexto: string;
  tamanho: number;
  cor: string;
}) {
  const { pessoa } = posicao;

  if (!pessoa) {
    return (
      <div className="flex items-center gap-3">
        <span
          aria-hidden
          style={{ width: tamanho + 10, height: tamanho + 10 }}
          className="flex shrink-0 items-center justify-center rounded-full border-2 border-dashed border-[#200F3B]/20 text-[#200F3B]/35"
        >
          <FaPlus className="h-3.5 w-3.5" />
        </span>
        <div className="min-w-0">
          <p className="text-[14px] font-semibold text-[#5C546E]">Vaga aberta</p>
          <p className="text-[13px] leading-snug text-[#5C546E]/80">{posicao.cargo}</p>
          <a
            href={URL_VEP}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Candidatar-se à vaga aberta de ${contexto}: ${posicao.cargo} (VEP, abre em nova aba)`}
            className="mt-1 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#4F17A8] underline-offset-4 transition hover:text-[#FF610F] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F17A8]"
          >
            Candidatar-se
            <FaArrowUpRightFromSquare aria-hidden className="h-2.5 w-2.5" />
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <Retrato pessoa={pessoa} tamanho={tamanho} cor={posicao.eleita ? COR_ELEITA : cor} />
      <div className="min-w-0 flex-1">
        <p className="text-[16px] font-bold leading-tight text-[#200F3B]">{pessoa.nome}</p>
        <p className="mt-0.5 text-[13px] leading-snug text-[#5C546E]">{posicao.cargo}</p>
        {posicao.eleita && <SeloEleita className="mt-1.5" />}
      </div>
      <LinkLinkedin pessoa={pessoa} />
    </div>
  );
}
