import CodeField from "./CodeField";
import { ArrowDownIcon, WhatsappIcon } from "./icons";
import { profile, business } from "../data";
import "./Hero.css";

export default function Hero() {
  return (
    <section id="top" className="hero">
      <CodeField className="hero__field" />
      <div className="hero__fade" />

      <div className="hero__content">
        <h1 className="hero__title">
          <span className="hero__kicker">{profile.role}</span>{" "}
          <span className="hero__name">{profile.name}</span>
        </h1>

        <a
          href={business.whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="btn btn--accent btn--code hero__cta"
          aria-label="Iniciar um projeto pelo WhatsApp"
        >
          <WhatsappIcon width="18" height="18" />
          <span>
            iniciar_projeto<span className="btn__parens">()</span>
          </span>
        </a>
      </div>

      <a className="hero__scroll" href="#sobre" aria-label="Rolar para a seção Sobre">
        <ArrowDownIcon />
      </a>
    </section>
  );
}
