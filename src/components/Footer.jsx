import { business } from "../data";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <p className="site-footer__brand">
          <strong className="site-footer__name">{business.name}</strong>
          <span className="site-footer__sep">·</span>
          <span className="site-footer__tag">{business.headline}</span>
        </p>

        <ul className="site-footer__info">
          <li>
            {business.city}, {business.state}
          </li>
          <li>
            <a href={business.whatsappUrl} target="_blank" rel="noreferrer" className="site-footer__link">
              WhatsApp: {business.whatsapp}
            </a>
          </li>
          <li>{business.hours}</li>
        </ul>
      </div>
    </footer>
  );
}
