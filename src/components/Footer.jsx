import { business, profile } from "../data";
import "./Footer.css";

const links = [
  { label: "whatsapp", href: business.whatsappUrl, external: true },
  { label: "email", href: `mailto:${profile.email}` },
  { label: "github", href: profile.github, external: true },
  { label: "linkedin", href: profile.linkedin, external: true },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <strong className="site-footer__name">{business.name}</strong>
            <span className="site-footer__comment">
              // {business.headline}, {business.state}
            </span>
          </div>

          <nav className="site-footer__links" aria-label="Contato e redes">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="site-footer__link"
                {...(link.external ? { target: "_blank", rel: "noreferrer" } : {})}
              >
                {link.label}
                <span className="btn__parens">()</span>
              </a>
            ))}
          </nav>
        </div>

        <div className="site-footer__bottom">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span>
            build: <span className="site-footer__accent">React + Vite</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
