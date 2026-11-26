"use client";

import { useCallback, useState } from "react";
import { whatsappLink } from "@/lib/constants";
import { FOTOS_UNIDADES } from "@/lib/unidades";
import { GaleriaUnidade } from "./GaleriaUnidade";
import { Foto } from "./ui/Foto";

const ROTACOES = ["-rotate-[7deg]", "rotate-[6deg]", "-rotate-[4deg]", "rotate-[8deg]"];

const CARTAO =
  "group flex h-full w-full flex-col rounded-[28px] bg-cream p-3 text-left transition-transform duration-300 hover:-translate-y-1";

export function CartaoUnidade({ unidade, indice }: { unidade: string; indice: number }) {
  const fotos = FOTOS_UNIDADES[unidade] ?? [];
  const temFotos = fotos.length > 0;
  const [aberta, setAberta] = useState(false);
  const fechar = useCallback(() => setAberta(false), []);

  const conteudo = (
    <>
      <div className="relative">
        <Foto
          src={fotos[0]?.src}
          alt={fotos[0]?.alt ?? ""}
          position={fotos[0]?.posicao}
          label="Foto da unidade em breve"
          className="aspect-[4/3] rounded-[20px] bg-soft"
        />
        {temFotos && (
          <span className="absolute right-3 top-3 rounded-full bg-deep/80 px-3 py-1 text-xs font-extrabold text-white">
            {fotos.length} {fotos.length === 1 ? "foto" : "fotos"}
          </span>
        )}
        <span
          aria-hidden
          className={`absolute -bottom-6 left-4 grid h-[52px] w-[52px] place-items-center border-2 border-white bg-orange font-heading text-2xl font-black text-deep shadow-[3px_4px_0_#052E63] transition-transform duration-300 group-hover:rotate-0 ${ROTACOES[indice % ROTACOES.length]}`}
        >
          {unidade[0]}
        </span>
      </div>
      <div className="flex flex-1 flex-col px-4 pb-4 pt-10">
        <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-blue">Unidade</p>
        <h3 className="mt-2 font-display text-[40px] font-semibold uppercase leading-none tracking-[-0.03em] text-deep">
          {unidade}
        </h3>
        <span className="mt-auto pt-6 text-sm font-extrabold text-blue">
          {temFotos ? "Saber mais: ver a unidade por dentro →" : "Falar com esta unidade ↗"}
        </span>
      </div>
    </>
  );

  if (!temFotos) {
    return (
      <a
        href={whatsappLink(`Olá! Quero saber mais sobre a unidade ${unidade} do CECAB.`)}
        target="_blank"
        rel="noopener noreferrer"
        className={CARTAO}
      >
        {conteudo}
      </a>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setAberta(true)}
        aria-haspopup="dialog"
        className={CARTAO}
      >
        {conteudo}
      </button>
      {aberta && <GaleriaUnidade unidade={unidade} fotos={fotos} onClose={fechar} />}
    </>
  );
}
