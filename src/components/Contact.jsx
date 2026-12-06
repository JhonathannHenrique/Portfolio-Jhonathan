import CodeField from "./CodeField";
import OutlineHeading from "./OutlineHeading";
import { GithubIcon, LinkedinIcon, MailIcon, WhatsappIcon } from "./icons";
import { profile, business } from "../data";
import "./Contact.css";

export default function Contact() {
  return (
    <section id="contato" className="section section--dark contact">
      <CodeField className="contact__field" />
      <div className="contact__fade" />

      <div className="container contact__top">
        <span className="kicker">Contato</span>
      </div>

      <h2 className="contact__title" aria-label="Vamos construir algo juntos?">
        <OutlineHeading lines={["VAMOS CONSTRUIR", "ALGO JUNTOS?"]} />
      </h2>

      <div className="container contact__bottom">
        <div className="contact__actions">
          <a href={business.whatsappUrl} target="_blank" rel="noreferrer" className="btn btn--accent">
            <WhatsappIcon width="18" height="18" /> WhatsApp {business.whatsapp}
          </a>
          <a href={`mailto:${profile.email}`} className="btn btn--outline">
            <MailIcon width="18" height="18" /> {profile.email}
          </a>
        </div>

        <div className="contact__socials">
          <a href={profile.github} target="_blank" rel="noreferrer" className="contact__social">
            <GithubIcon /> GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="contact__social">
            <LinkedinIcon /> LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
