export type Etapa = {
  slug: string;
  fase: string;
  verbo: string;
  texto: string;
  marcador: string;
  foto: string;
  alt: string;
  titulo: string;
  intro: string;
  destaques: { titulo: string; texto: string }[];
  cta: string;
};

export const ETAPAS: Etapa[] = [
  {
    slug: "educacao-infantil",
    fase: "Educação Infantil",
    verbo: "Descobrir",
    texto:
      "As primeiras experiências de aprendizado, convivência e descoberta do mundo.",
    marcador: "bg-orange",
    foto: "/fotos/infantil-pintura.webp",
    alt: "Crianças da Educação Infantil pintando juntas em uma mesa",
    titulo: "Aprender brincando, descobrir o mundo.",
    intro:
      "É na Educação Infantil que a criança vive as primeiras experiências na escola. Cada dia é feito de descobertas, brincadeiras e convivência, em um ambiente acolhedor e seguro.",
    destaques: [
      {
        titulo: "Aprender brincando",
        texto:
          "Pintura, música, histórias e brincadeiras desenvolvem a curiosidade e a criatividade.",
      },
      {
        titulo: "Primeiros passos no inglês",
        texto:
          "O ensino bilíngue começa cedo, de forma leve e natural, como parte da rotina.",
      },
      {
        titulo: "Convivência e valores",
        texto:
          "Dividir, esperar a vez, cuidar do colega: os valores são vividos desde os primeiros anos.",
      },
      {
        titulo: "Família por perto",
        texto: "Escola e família acompanham juntas cada conquista da criança.",
      },
    ],
    cta: "Agendar uma visita",
  },
  {
    slug: "fundamental-1",
    fase: "Fundamental 1",
    verbo: "Construir",
    texto:
      "Do 1º ao 5º ano, a base da leitura, da escrita e do cálculo se consolida.",
    marcador: "bg-blue",
    foto: "/fotos/fundamental-quadro.webp",
    alt: "Alunos do Fundamental 1 resolvendo contas no quadro branco",
    titulo: "Base sólida para crescer com autonomia.",
    intro:
      "No Fundamental 1, do 1º ao 5º ano, o aluno constrói a base do conhecimento e ganha, ano a ano, mais autonomia e responsabilidade pela própria aprendizagem.",
    destaques: [
      {
        titulo: "Leitura, escrita e cálculo",
        texto:
          "Os fundamentos que acompanham o aluno em todas as áreas do conhecimento.",
      },
      {
        titulo: "Inglês no dia a dia",
        texto:
          "O ensino bilíngue amplia a comunicação e abre caminho para novas culturas.",
      },
      {
        titulo: "Projetos e eventos",
        texto:
          "Joginpe, Folclore, passeios e apresentações tornam o aprendizado vivo.",
      },
      {
        titulo: "Autonomia e responsabilidade",
        texto:
          "O aluno aprende a se organizar, cumprir combinados e trabalhar em equipe.",
      },
    ],
    cta: "Agendar uma visita",
  },
  {
    slug: "fundamental-2",
    fase: "Fundamental 2",
    verbo: "Ampliar",
    texto:
      "Do 6º ao 9º ano, novas disciplinas, mais autonomia e o olhar para o mundo se amplia.",
    marcador: "bg-deep",
    foto: "/fotos/proximos-passos.webp",
    alt: "Aluno do CECAB sorrindo e fazendo sinal de positivo durante atividade",
    titulo: "Ampliar horizontes e ganhar autonomia.",
    intro:
      "No Fundamental 2, do 6º ao 9º ano, o aluno encontra um professor para cada disciplina, aprofunda os conteúdos e assume mais responsabilidade pela própria rotina de estudos.",
    destaques: [
      {
        titulo: "Um professor por disciplina",
        texto:
          "Cada área do conhecimento ganha mais profundidade, com professores dedicados a ela.",
      },
      {
        titulo: "Inglês no dia a dia",
        texto:
          "O ensino bilíngue segue ampliando a comunicação e o contato com novas culturas.",
      },
      {
        titulo: "Projetos e eventos",
        texto:
          "Joginpe, Folclore, passeios e apresentações em que o aluno participa e lidera.",
      },
      {
        titulo: "Organização e responsabilidade",
        texto:
          "O aluno aprende a planejar os estudos, cumprir prazos e trabalhar em equipe.",
      },
    ],
    cta: "Agendar uma visita",
  },
  {
    slug: "ensino-medio",
    fase: "Ensino Médio",
    verbo: "Preparar",
    texto:
      "Aprofundamento e preparação para as escolhas que vêm depois da escola.",
    marcador: "border-[7px] border-orange bg-white",
    foto: "/fotos/medio-laboratorio.webp",
    alt: "Alunas do Ensino Médio do CECAB fazendo um experimento no laboratório de ciências",
    titulo: "Aprofundar e se preparar para o que vem depois.",
    intro:
      "No Ensino Médio, o aluno aprofunda os conteúdos e começa a desenhar o próprio caminho, com orientação para fazer escolhas conscientes.",
    destaques: [
      {
        titulo: "Aprofundamento",
        texto:
          "Conteúdos trabalhados com mais profundidade, preparando o aluno para novos desafios.",
      },
      {
        titulo: "ENEM e vestibulares",
        texto:
          "Preparação para as provas que dão acesso à faculdade e a outras oportunidades.",
      },
      {
        titulo: "Projeto de vida",
        texto:
          "Espaço para refletir sobre interesses, talentos e possibilidades de carreira.",
      },
      {
        titulo: "Protagonismo",
        texto:
          "Encenações, esportes e eventos em que o aluno assume a liderança.",
      },
    ],
    cta: "Agendar uma visita",
  },
];
