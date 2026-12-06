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
    items: ["Git", "Docker", "Figma", "Vite", "CI/CD"],
  },
];

export const projects = [
  {
    title: "Laura Marcelino",
    description:
      "Site institucional para social media e storymaker: apresentação de serviços, portfólio de trabalhos e contato.",
    tags: ["React", "Vite"],
    image: laura,
    url: "https://lauramarcelino.com.br/",
  },
  {
    title: "DVN Digital",
    description:
      "Landing page para SaaS de gestão de agendamentos, com painel de horários, planos e captação de leads.",
    tags: ["React", "Vite"],
    image: dvn,
    url: "https://dvndigital.vercel.app/",
  },
  {
    title: "Garagem Elshaday",
    description:
      "Site para estúdio de estética automotiva premium, com vitrine de serviços, depoimentos e agendamento online.",
    tags: ["HTML", "CSS", "JavaScript"],
    image: garagem,
    url: "https://garagemelshaday.vercel.app",
  },
  {
    title: "Parkiei",
    description:
      "Landing page para app de mobilidade que mapeia vagas de estacionamento livres em tempo real, com visualização 3D do produto.",
    tags: ["HTML", "CSS", "JavaScript"],
    image: parkiei,
    url: "https://parkiei.vercel.app/",
  },
  {
    title: "NR Detailer",
    description:
      "Site institucional para estúdio de estética automotiva, com carrossel de planos e vitrine de serviços.",
    tags: ["React", "Vite"],
    image: nrdetailer,
    url: "https://www.nrdetailer.com.br/",
  },
  {
    title: "Voluntários do Conhecimento",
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
  hours: "Aberto 24 horas, todos os dias",
  services: ["Sites", "LPs para conversão", "Automações", "IA"],
  payment: "PIX, cartão, dinheiro e transferência bancária",
  searches: ["criação de sites", "landing page", "site profissional"],
  intro:
    "Sou Software Developer em Joinville e crio sites, landing pages que convertem, automações e soluções com IA. Meu foco é construir a presença digital do seu negócio: uma vitrine para as pessoas conhecerem os seus serviços e transformarem visitas em vendas. Atendo todo o Brasil.",
};

export const faq = [
  {
    question: "Quanto custa a criação de um site em Joinville?",
    answer:
      "Cada projeto ganha um orçamento personalizado, pensado para caber no seu bolso. Me manda pelo WhatsApp o que você precisa e eu te respondo com o valor.",
  },
  {
    question: "Como funciona o atendimento?",
    answer:
      "Você me conta o seu objetivo, ou o problema que quer resolver, pelo WhatsApp ou por e-mail. A partir disso eu monto um orçamento sob medida para o seu projeto.",
  },
  {
    question: "Quanto tempo leva para ficar pronto?",
    answer:
      "Em média, é imediato. Assim que o orçamento é aprovado, o seu projeto já entra em produção.",
  },
  {
    question: "Quais regiões você atende?",
    answer:
      "Atendo todo o Brasil. Estou em Joinville, no Norte de Santa Catarina, e o atendimento acontece pelo WhatsApp ou por e-mail.",
  },
  {
    question: "Quais serviços você oferece?",
    answer:
      "Crio sites, landing pages (LPs) pensadas para conversão, automações e soluções com inteligência artificial.",
  },
  {
    question: "Por que escolher Jhonathan Henrique - Software Developer para a criação de sites?",
    answer:
      "Porque eu não entrego só um site: construo a presença digital do seu negócio com foco total em converter visitas em vendas. Seu site vira uma vitrine para as pessoas conhecerem os seus serviços, ou um portfólio do seu trabalho, para você ser visto e escalar.",
  },
  {
    question: "Você atende 24 horas?",
    answer: "Sim. Atendo 24 horas, todos os dias da semana.",
  },
  {
    question: "Como peço um orçamento?",
    answer: "É só me chamar no WhatsApp (47) 99208-5144 ou pelo Instagram.",
  },
];

export const nav = [
  { label: "Sobre", href: "#sobre" },
  { label: "Stack", href: "#stack" },
  { label: "Projetos", href: "#projetos" },
  { label: "Contato", href: "#contato" },
];
