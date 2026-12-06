// Edite este arquivo para colocar suas informações reais.

import laura from "./assets/projects/laura.jpg";
import dvn from "./assets/projects/dvn.jpg";
import garagem from "./assets/projects/garagem.jpg";
import parkiei from "./assets/projects/parkiei.jpg";
import nrdetailer from "./assets/projects/nrdetailer.jpg";
import raizes from "./assets/projects/raizes.jpg";
import roleta from "./assets/projects/roleta.jpg";

export const profile = {
  name: "Jhonathan Henrique",
  role: "Software Developer",
  email: "contato@jhonathanhenrique.com.br",
  github: "https://github.com/JhonathannHenrique",
  linkedin: "https://www.linkedin.com/in/jhonathannhenrique/",
  bio: "Desenvolvedor de software focado em construir produtos digitais rápidos, acessíveis e bem estruturados — do backend à interface. Gosto de transformar problemas complexos em soluções simples de usar.",
};

export const stats = [
  { value: "3+", label: "Anos de experiência" },
  { value: "20+", label: "Projetos entregues" },
  { value: "10+", label: "Tecnologias no dia a dia" },
];

// Edite com seu curso, instituição e período reais assim que tiver em mãos.
export const education = {
  course: "",
  institution: "",
  period: "",
};

export const highlights = [
  {
    icon: "code",
    text: "Construção de aplicações modernas, organizadas e focadas em uma boa experiência para o usuário.",
  },
  {
    icon: "puzzle",
    text: "Criação de automações para otimizar processos, reduzir tarefas manuais e aumentar a produtividade.",
  },
  {
    icon: "chat",
    text: "Exploração de novas tecnologias e inteligência artificial para criar soluções mais inteligentes e eficientes.",
  },
];

export const stack = [
  {
    group: "Frontend",
    items: ["JavaScript", "TypeScript", "React", "Next.js", "HTML5", "CSS3"],
  },
  {
    group: "Backend",
    items: ["Node.js", "Express", "PostgreSQL", "MongoDB", "REST APIs"],
  },
  {
    group: "Ferramentas",
    items: ["Git", "Docker", "Figma", "Excalidraw", "Vite", "CI/CD"],
  },
];

export const projects = [
  {
    title: "Laura Marcelino",
    type: "Site institucional",
    description:
      "Site institucional para social media e storymaker: apresentação de serviços, portfólio de trabalhos e contato.",
    tags: ["React", "Vite"],
    image: laura,
    url: "https://lauramarcelino.com.br/",
  },
  {
    title: "DVN Digital",
    type: "Landing page",
    description:
      "Landing page para SaaS de gestão de agendamentos, com painel de horários, planos e captação de leads.",
    tags: ["React", "Vite"],
    image: dvn,
    url: "https://dvndigital.vercel.app/",
  },
  {
    title: "Garagem Elshaday",
    type: "Site institucional",
    description:
      "Site para estúdio de estética automotiva premium, com vitrine de serviços, depoimentos e agendamento online.",
    tags: ["HTML", "CSS", "JavaScript"],
    image: garagem,
    url: "https://garagemelshaday.vercel.app",
  },
  {
    title: "Parkiei",
    type: "Landing page",
    description:
      "Landing page para app de mobilidade que mapeia vagas de estacionamento livres em tempo real, com visualização 3D do produto.",
    tags: ["HTML", "CSS", "JavaScript"],
    image: parkiei,
    url: "https://parkiei.vercel.app/",
  },
  {
    title: "NR Detailer",
    type: "Site institucional",
    description:
      "Site institucional para estúdio de estética automotiva, com carrossel de planos e vitrine de serviços.",
    tags: ["React", "Vite"],
    image: nrdetailer,
    url: "https://www.nrdetailer.com.br/",
  },
  {
    title: "Voluntários do Conhecimento",
    type: "Plataforma web",
    description:
      "Plataforma social que conecta professores voluntários a ONGs educacionais, ampliando o acesso à educação.",
    tags: ["React", "Vite"],
    image: raizes,
    url: "https://proj-raizes.netlify.app/",
  }
];

// Dados do negócio. Daqui saem o topo, as perguntas frequentes, o rodapé,
// a ficha para o Google (JSON-LD) e o llms.txt — mude aqui e tudo acompanha.
export const business = {
  name: "Jhonathan Henrique - Software Developer",
  url: "https://jhonathanhenrique.com.br/",
  headline: "Criação de sites em Joinville",
  city: "Joinville",
  state: "SC",
  region: "Norte de Santa Catarina",
  areaServed: "Atendo todo o Brasil",
  whatsapp: "(47) 99208-5144",
  phone: "+5547992085144",
  whatsappUrl:
    "https://wa.me/5547992085144?text=" +
    encodeURIComponent("Olá, Jhonathan! Vim pelo site e quero um orçamento."),
  services: ["Sites", "LPs para conversão", "Automações", "IA"],
  payment: "PIX, cartão, dinheiro e transferência bancária",
  searches: ["criação de sites", "landing page", "site profissional"],
  intro:
    "Formado em Análise e Desenvolvimento de Sistemas e especializado em Engenharia de Software, desenvolvo sites, landing pages e sistemas pensados para gerar resultado, com automações e inteligência artificial que tiram o trabalho manual do caminho. De Joinville para todo o Brasil, ajudo empresas e profissionais a conquistar presença digital e transformar visitas em vendas.",
};

export const faq = [
  {
    question: "Quanto custa a criação de um site em Joinville?",
    answer:
      "Cada projeto recebe um orçamento personalizado, definido a partir do escopo e dos objetivos do seu negócio, com valores acessíveis. Envie a sua necessidade pelo WhatsApp ou por e-mail e receba uma proposta sob medida.",
  },
  {
    question: "Como funciona o atendimento?",
    answer:
      "Tudo começa pelo seu objetivo ou pelo desafio que você quer resolver. Você me apresenta o cenário pelo WhatsApp ou por e-mail, eu analiso o que o projeto precisa e envio um orçamento alinhado a ele.",
  },
  {
    question: "Quanto tempo leva para ficar pronto?",
    answer:
      "O atendimento é imediato. Após a aprovação do orçamento, a primeira entrega é feita em uma semana útil.",
  },
  {
    question: "Quais regiões você atende?",
    answer:
      "Atendo clientes de todo o Brasil. Estou baseado em Joinville, no Norte de Santa Catarina, e conduzo os projetos pelo WhatsApp e por e-mail.",
  },
  {
    question: "Quais serviços você oferece?",
    answer:
      "Desenvolvo sites profissionais, landing pages focadas em conversão, automações de processos e soluções com inteligência artificial.",
  },
  {
    question: "Por que escolher Jhonathan Henrique - Software Developer para a criação de sites?",
    answer:
      "Cada projeto é pensado para construir uma presença digital sólida, com foco total em conversão. O site se torna uma vitrine dos seus serviços, ou um portfólio do seu trabalho, para que o seu negócio seja visto, gere vendas e tenha espaço para escalar.",
  },
  {
    question: "Como peço um orçamento?",
    answer:
      "Os orçamentos são feitos pelo WhatsApp ou por e-mail. Os dois canais estão logo abaixo, na seção de contato.",
  },
];

export const nav = [
  { label: "Sobre", href: "#sobre" },
  { label: "Stack", href: "#stack" },
  { label: "Projetos", href: "#projetos" },
  { label: "Contato", href: "#contato" },
];
