# Portfólio · Jhonathan Henrique

Meu site pessoal de desenvolvedor: quem sou, a stack que uso no dia a dia, projetos que entreguei e como falar comigo.

**Acesse:** [jhonathanhenrique.com.br](https://jhonathanhenrique.com.br)

## Sobre

Página única feita em React com Vite, sem biblioteca de UI e sem framework de CSS: os estilos são CSS puro, um arquivo por componente. O conteúdo (perfil, números, stack, projetos e menu) fica centralizado em `src/data.js`, então atualizar o portfólio é editar um arquivo só, sem mexer nos componentes.

## Funcionalidades

- **Hero com fundo animado em canvas**: uma grade de caracteres de código que pisca com ruído suave e acende perto do cursor. A animação pausa quando a aba fica em segundo plano e para quando o sistema pede movimento reduzido (`prefers-reduced-motion`).
- **Sobre mim** com efeito de digitação no título, números de destaque e cartões com as áreas de atuação.
- **Stack** organizada em Frontend, Backend e Ferramentas.
- **Projetos** em carrossel horizontal com botões de anterior/próximo que se desabilitam nas pontas; cada cartão leva ao projeto publicado.
- **Contato** com e-mail, GitHub e LinkedIn, sobre o mesmo fundo animado do hero.
- Layout responsivo e navegação por âncoras (`#sobre`, `#stack`, `#projetos`, `#contato`).

## Tecnologias

- React 19
- Vite 8
- CSS puro (um arquivo por componente)
- Canvas 2D API (fundo animado)
- Oxlint (lint)

## Como rodar

Pré-requisito: Node.js 20 ou superior.

```bash
npm install
npm run dev       # ambiente de desenvolvimento
npm run build     # build de produção em dist/
npm run preview   # serve o build localmente
npm run lint      # Oxlint
```

Não usa variáveis de ambiente.

## Estrutura

```
src/
├── App.jsx            # monta as seções da página
├── data.js            # perfil, números, stack, projetos e menu
├── index.css          # estilos globais e variáveis
├── assets/            # avatar e imagens dos projetos
└── components/
    ├── Header.jsx     # menu fixo
    ├── Hero.jsx       # abertura com o fundo animado
    ├── CodeField.jsx  # canvas dos caracteres animados
    ├── About.jsx      # sobre mim, números e destaques
    ├── Typewriter.jsx # efeito de digitação
    ├── Stack.jsx      # tecnologias
    ├── Projects.jsx   # carrossel de projetos
    ├── Contact.jsx    # contato
    └── icons.jsx      # ícones SVG
```

## Autor

**Jhonathan Henrique**, desenvolvedor de software, formado em Análise e Desenvolvimento de Sistemas e cursando pós-graduação em Engenharia de Software. Santa Catarina.

- Site: [jhonathanhenrique.com.br](https://jhonathanhenrique.com.br)
- LinkedIn: [linkedin.com/in/jhonathannhenrique](https://www.linkedin.com/in/jhonathannhenrique/)
