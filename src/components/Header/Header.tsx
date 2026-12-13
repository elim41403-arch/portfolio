import "./Header.css";
import Menu from "../../assets/menuIcon.svg";
import { profile } from "../../data/profile";
import { useState } from "react";
import Contact from "../Contact/Contact";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="header">
      <a className="header__brand" href="#home">
        {profile.name}
      </a>
      <button
        className="header__menu-btn"
        type="button"
        aria-expanded={isOpen}
        aria-controls="header-nav"
        aria-label={isOpen ? "Close Menu" : "Open Menu"}
        onClick={() => setIsOpen((open) => !open)}
      >
        <img src={Menu} alt="Menu Button" />
      </button>
      <nav
        className={isOpen ? "header__nav header__nav_mobile" : "header__nav"}
      >
        <a className="header__link" href="#home">
          Home
        </a>
        <a className="header__link" href="#skills">
          Skills
        </a>
        <a className="header__link" href="#projects">
          Projects
        </a>
        <a className="header__link" href="#contact">
          Contact
        </a>
        {isOpen && <Contact variant="menu" />}
      </nav>
    </header>
  );
}
