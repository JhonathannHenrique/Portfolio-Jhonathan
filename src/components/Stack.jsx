import { stack } from "../data";
import "./Stack.css";

export default function Stack() {
  return (
    <section id="stack" className="section section--dark stack">
      <div className="container">
        <div className="section__head">
          <span className="kicker">Stack</span>
          <h2 className="section__title">Tecnologias que uso no dia a dia.</h2>
        </div>

        <div className="stack__groups">
          {stack.map((group) => (
            <div key={group.group} className="stack__group">
              <h3 className="stack__group-title">{group.group}</h3>
              <ul className="stack__pills">
                {group.items.map((item) => (
                  <li key={item} className="stack__pill">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
