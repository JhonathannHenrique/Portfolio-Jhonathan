import CodeField from "./CodeField";
import { ArrowDownIcon } from "./icons";
import { profile } from "../data";
import "./Hero.css";

export default function Hero() {
  return (
    <section id="top" className="hero">
      <CodeField className="hero__field" />
      <div className="hero__fade" />

      <div className="hero__content">
        <p className="hero__kicker">{profile.role}</p>
        <h1 className="hero__name">{profile.name}</h1>
      </div>

      <a className="hero__scroll" href="#sobre" aria-label="Rolar para a seção Sobre">
        <ArrowDownIcon />
      </a>
    </section>
  );
}
