import { UNIDADES } from "@/lib/constants";
import { CartaoUnidade } from "./CartaoUnidade";
import { Reveal } from "./ui/Reveal";

export function Unidades() {
  return (
    <section id="unidades" className="bg-white py-20 md:py-[110px]">
      <div className="wrap">
        <Reveal className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div>
            <p className="eyebrow text-blue">Unidades</p>
            <h2 className="ds-h2 mt-6 text-deep">
              Quatro unidades,
              <br />
              <span className="text-orange">um propósito.</span>
            </h2>
          </div>
          <p className="max-w-lg text-lg leading-relaxed text-muted">
            Escolha a unidade mais perto de você e veja como ela é por dentro.
          </p>
        </Reveal>

        <ul className="mt-16 grid gap-[18px] sm:grid-cols-2 lg:grid-cols-4">
          {UNIDADES.map((unidade, i) => (
            <li key={unidade}>
              <CartaoUnidade unidade={unidade} indice={i} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
