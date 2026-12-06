import { stats, education, highlights, business } from "../data";
import { CodeIcon, PuzzleIcon, ChatIcon, GraduationCapIcon } from "./icons";
import Typewriter from "./Typewriter";
import "./About.css";

const ICONS = {
  code: CodeIcon,
  puzzle: PuzzleIcon,
  chat: ChatIcon,
};

const hasEducation = Boolean(education.course);

export default function About() {
  const cards = hasEducation
    ? [...highlights, { icon: "education", text: null }]
    : highlights;

  return (
    <section id="sobre" className="section section--paper about">
      <div className="container about__inner">
        <div className="about__prose">
          <span className="kicker">Sobre mim</span>
          <h2 className="about__title">
            Prazer, eu <Typewriter words={["sou o Jhonathan", "sou Desenvolvedor"]}/>.
          </h2>

          <p className="about__text">
Sou desenvolvedor de software, formado em Análise e Desenvolvimento de Sistemas e atualmente cursando Pós-Graduação em Engenharia de Software.

Neste espaço, compartilho minha trajetória, projetos e experiências no desenvolvimento de soluções digitais, explorando tecnologias, automação, inteligência artificial e desenvolvimento de sistemas.          </p>

          <p className="about__text">{business.intro}</p>

          <ul className="about__stats">
            {stats.map((stat) => (
              <li key={stat.label} className="about__stat">
                <span className="about__stat-value">{stat.value}</span>
                <span className="about__stat-label">{stat.label}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="hcards">
          {cards.map((item, i) => {
            const num = String(i + 1).padStart(2, "0");

            if (item.icon === "education") {
              return (
                <article key="education" className="hcard">
                  <div className="hcard__head">
                    <GraduationCapIcon className="hcard__icon" />
                    <span className="hcard__num">[ {num} ]</span>
                  </div>
                  <h3 className="hcard__text">
                    {education.course}
                    <span className="hcard__sub">
                      {education.institution} — {education.period}
                    </span>
                  </h3>
                </article>
              );
            }

            const Icon = ICONS[item.icon];
            return (
              <article key={item.text} className="hcard">
                <div className="hcard__head">
                  <Icon className="hcard__icon" />
                  <span className="hcard__num">[ {num} ]</span>
                </div>
                <h3 className="hcard__text">{item.text}</h3>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
