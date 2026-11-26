export type FotoUnidade = { src: string; alt: string; posicao?: string };

const pasta = (slug: string) => `/fotos/unidades/${slug}`;

// Fotos de dentro de cada unidade. A primeira é a capa do cartão.
// Unidade sem fotos aqui: o cartão mostra "Foto da unidade em breve" e leva ao WhatsApp.
export const FOTOS_UNIDADES: Record<string, FotoUnidade[]> = {
  "Nova Iguaçu": [
    {
      src: `${pasta("nova-iguacu")}/01.webp`,
      alt: "Fachada da unidade Nova Iguaçu",
      posicao: "center 40%",
    },
  ],
  Centro: [
    { src: `${pasta("centro")}/01.webp`, alt: "Recepção da unidade Centro, com o letreiro CECAB" },
    { src: `${pasta("centro")}/02.webp`, alt: "Balcão da secretaria da unidade Centro" },
    { src: `${pasta("centro")}/03.webp`, alt: "Auditório com cadeiras azuis e projetor" },
    { src: `${pasta("centro")}/04.webp`, alt: "Brinquedoteca com escorregador e piscina de bolinhas" },
    { src: `${pasta("centro")}/05.webp`, alt: "Sala de aula com carteiras verdes e murais coloridos" },
    { src: `${pasta("centro")}/06.webp`, alt: "Estúdio de gravação com ring light" },
    { src: `${pasta("centro")}/fachada.webp`, alt: "Fachada da unidade Centro" },
  ],
  Japeri: [
    { src: `${pasta("japeri")}/03.webp`, alt: "Fachada da unidade Japeri" },
    { src: `${pasta("japeri")}/02.webp`, alt: "Brinquedoteca com circuito de escorregadores" },
    { src: `${pasta("japeri")}/01.webp`, alt: "Laboratório de ciências com modelos do corpo humano e microscópio" },
    { src: `${pasta("japeri")}/04.webp`, alt: "Jardim interno com palmeiras" },
  ],
  Mucajá: [
    { src: `${pasta("mucaja")}/04.webp`, alt: "Fachada da unidade Mucajá" },
    { src: `${pasta("mucaja")}/02.webp`, alt: "Brinquedoteca com casinha e escorregadores" },
    { src: `${pasta("mucaja")}/03.webp`, alt: "Sala de cinema com telão" },
    { src: `${pasta("mucaja")}/01.webp`, alt: "Pátio coberto com bicicletas e mesa de pebolim" },
  ],
};
