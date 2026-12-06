import { useEffect, useRef, useState } from "react";
import { projects } from "../data";
import { ArrowUpRightIcon, ArrowLeftIcon, ArrowRightIcon } from "./icons";
import "./Projects.css";

const pad = (n) => String(n).padStart(2, "0");
const hostOf = (url) => new URL(url).hostname.replace(/^www\./, "");

export default function Projects() {
  const trackRef = useRef(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  // Barra de rolagem própria: tamanho = parte visível, posição = quanto já rolou.
  const [thumb, setThumb] = useState({ size: 0.5, offset: 0 });

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    function updateEdges() {
      const max = track.scrollWidth - track.clientWidth;
      setAtStart(track.scrollLeft <= 4);
      setAtEnd(track.scrollLeft >= max - 4);
      setThumb({
        size: Math.min(1, track.clientWidth / track.scrollWidth),
        offset: track.scrollLeft / track.scrollWidth,
      });
    }

    updateEdges();
    track.addEventListener("scroll", updateEdges, { passive: true });
    const ro = new ResizeObserver(updateEdges);
    ro.observe(track);
    return () => {
      track.removeEventListener("scroll", updateEdges);
      ro.disconnect();
    };
  }, []);

  function scrollByCards(direction) {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector(".project-card");
    const gap = parseFloat(getComputedStyle(track).columnGap || "24");
    const amount = card ? card.getBoundingClientRect().width + gap : track.clientWidth;
    track.scrollBy({ left: direction * amount, behavior: "smooth" });
  }

  return (
    <section id="projetos" className="section section--paper projects">
      <div className="container">
        <div className="projects__head">
          <div className="section__head projects__head-text">
            <span className="kicker">Projetos</span>
            <h2 className="section__title">Projetos que já estão no ar.</h2>
            <p className="section__lede">
              Sites, landing pages e plataformas desenvolvidos para negócios reais, do layout ao código.
            </p>
          </div>

          <div className="projects__nav">
            <span className="projects__count">[ {pad(projects.length)} projetos ]</span>
            <button
              type="button"
              className="projects__nav-btn"
              onClick={() => scrollByCards(-1)}
              disabled={atStart}
              aria-label="Projeto anterior"
            >
              <ArrowLeftIcon />
            </button>
            <button
              type="button"
              className="projects__nav-btn"
              onClick={() => scrollByCards(1)}
              disabled={atEnd}
              aria-label="Próximo projeto"
            >
              <ArrowRightIcon />
            </button>
          </div>
        </div>

        <div className="projects__track" ref={trackRef}>
          {projects.map((project, i) => (
            <a
              key={project.title}
              href={project.url}
              target="_blank"
              rel="noreferrer"
              className="project-card"
            >
              <div className="project-card__browser" aria-hidden="true">
                <span className="project-card__dots">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="project-card__url">{hostOf(project.url)}</span>
              </div>

              <div className="project-card__cover">
                <img src={project.image} alt={`Captura de tela do site ${project.title}`} loading="lazy" />
              </div>

              <div className="project-card__body">
                <div className="project-card__meta">
                  <span className="project-card__num">[ {pad(i + 1)} ]</span>
                  <span className="project-card__type">{project.type}</span>
                </div>

                <h3 className="project-card__title">{project.title}</h3>
                <p className="project-card__description">{project.description}</p>

                <ul className="project-card__tags">
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>

                <span className="project-card__cta">
                  ver_projeto<span className="btn__parens">()</span>
                  <ArrowUpRightIcon className="project-card__arrow" />
                </span>
              </div>
            </a>
          ))}
        </div>

        <div className="projects__scrollbar" aria-hidden="true">
          <span
            className="projects__scrollbar-thumb"
            style={{ width: `${thumb.size * 100}%`, transform: `translateX(${(thumb.offset / thumb.size) * 100}%)` }}
          />
        </div>
      </div>
    </section>
  );
}
