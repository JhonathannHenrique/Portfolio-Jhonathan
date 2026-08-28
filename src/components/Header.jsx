import { nav } from "../data";
import "./Header.css";

export default function Header() {
  return (
    <header className="site-header">
      <nav className="site-header__nav">
        {nav.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
