"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { whatsappLink } from "@/lib/constants";
import type { FotoUnidade } from "@/lib/unidades";

type Props = {
  unidade: string;
  fotos: FotoUnidade[];
  onClose: () => void;
};

export function GaleriaUnidade({ unidade, fotos, onClose }: Props) {
  const [atual, setAtual] = useState(0);
  const fecharRef = useRef<HTMLButtonElement>(null);
  const total = fotos.length;
  const anterior = () => setAtual((i) => (i - 1 + total) % total);
  const proxima = () => setAtual((i) => (i + 1) % total);

  useEffect(() => {
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    fecharRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") setAtual((i) => (i - 1 + total) % total);
      if (event.key === "ArrowRight") setAtual((i) => (i + 1) % total);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose, total]);

  const foto = fotos[atual];

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Fotos da unidade ${unidade}`}
      className="fixed inset-0 z-[70] flex flex-col bg-deep/95 text-white"
      onClick={onClose}
    >
      <div
        className="wrap flex w-full flex-1 flex-col gap-4 py-5 md:py-8"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-orange2">
              Por dentro da unidade
            </p>
            <h3 className="mt-1 font-display text-3xl font-semibold uppercase leading-none tracking-[-0.03em] md:text-4xl">
              {unidade}
            </h3>
          </div>
          <button
            ref={fecharRef}
            type="button"
            onClick={onClose}
            aria-label="Fechar fotos"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full border-2 border-white/30 text-2xl leading-none transition hover:border-white"
          >
            ×
          </button>
        </div>

        <div className="relative flex min-h-0 flex-1 items-center justify-center">
          <img
            key={foto.src}
            src={foto.src}
            alt={foto.alt}
            className="max-h-full max-w-full rounded-[20px] object-contain"
          />
          {total > 1 && (
            <>
              <button
                type="button"
                onClick={anterior}
                aria-label="Foto anterior"
                className="absolute left-0 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-orange font-heading text-2xl font-black text-deep shadow-[3px_4px_0_#000] md:-left-2"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={proxima}
                aria-label="Próxima foto"
                className="absolute right-0 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-orange font-heading text-2xl font-black text-deep shadow-[3px_4px_0_#000] md:-right-2"
              >
                ›
              </button>
            </>
          )}
        </div>

        <p className="text-center text-sm text-white/80" aria-live="polite">
          {foto.alt} · {atual + 1}/{total}
        </p>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <ul className="flex gap-2 overflow-x-auto pb-1">
            {fotos.map((f, i) => (
              <li key={f.src} className="shrink-0">
                <button
                  type="button"
                  onClick={() => setAtual(i)}
                  aria-label={`Ver foto ${i + 1}: ${f.alt}`}
                  aria-current={i === atual}
                  className={`block h-14 w-20 overflow-hidden rounded-lg border-2 transition ${
                    i === atual ? "border-orange" : "border-transparent opacity-60 hover:opacity-100"
                  }`}
                >
                  <img src={f.src} alt="" loading="lazy" className="h-full w-full object-cover" />
                </button>
              </li>
            ))}
          </ul>
          <a
            href={whatsappLink(`Olá! Quero saber mais sobre a unidade ${unidade} do CECAB.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-orange px-6 py-3 text-sm font-extrabold text-deep transition hover:bg-orange2"
          >
            Falar com esta unidade ↗
          </a>
        </div>
      </div>
    </div>,
    document.body
  );
}
