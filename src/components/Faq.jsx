import { faq } from "../data";
import { PlusIcon } from "./icons";
import "./Faq.css";

export default function Faq() {
  return (
    <section id="perguntas" className="section section--dark faq">
      <div className="container faq__inner">
        <div className="section__head faq__head">
          <span className="kicker">Dúvidas</span>
          <h2 className="section__title">Perguntas frequentes.</h2>
          <p className="section__lede">O que você precisa saber antes de começar o seu projeto.</p>
        </div>

        <ul className="faq__list">
          {faq.map((item, i) => (
            <li key={item.question} className="faq__item">
              <details className="faq__details">
                <summary className="faq__summary">
                  <span className="faq__num">[ {String(i + 1).padStart(2, "0")} ]</span>
                  <h3 className="faq__question">{item.question}</h3>
                  <PlusIcon className="faq__icon" aria-hidden="true" />
                </summary>
                <p className="faq__answer">{item.answer}</p>
              </details>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
