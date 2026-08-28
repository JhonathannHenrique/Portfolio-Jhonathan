import { useEffect, useRef, useState } from "react";
import { projects } from "../data";
import { ArrowUpRightIcon, ArrowLeftIcon, ArrowRightIcon } from "./icons";
import "./Projects.css";

export default function Projects() {
  const trackRef = useRef(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    function updateEdges() {
      const max = track.scrollWidth - track.clientWidth;
      setAtStart(track.scrollLeft <= 4);
      setAtEnd(track.scrollLeft >= max - 4);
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
            <h2 className="section__title">Alguns trabalhos recentes.</h2>
          </div>

          <div className="projects__nav">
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
          {projects.map((project) => (
            <a
              key={project.title}
              href={project.url}
              target="_blank"
              rel="noreferrer"
              className="project-card"
            >
              <div className="project-card__cover">
                <img src={project.image} alt={`Captura de tela do site ${project.title}`} loading="lazy" />
              </div>

              <div className="project-card__body">
                <div className="project-card__heading">
                  <h3 className="project-card__title">{project.title}</h3>
                  <ArrowUpRightIcon className="project-card__arrow" />
                </div>
                <p className="project-card__description">{project.description}</p>

                <ul className="project-card__tags">
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
