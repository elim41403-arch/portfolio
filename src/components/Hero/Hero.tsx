import "./Hero.css";
import { profile } from "../../data/profile";

export function Hero() {
  return (
    <section id="home" className="hero">
      <p className="hero__intro">HI, I'M</p>
      <h1 className="hero__name">{profile.name}</h1>
      <h2>{profile.title}</h2>
      <p className="hero__blurb">{profile.blurb}</p>
      <nav className="hero__nav">
        <a
          className="hero__github-link"
          href={profile.githubUrl}
          target="_blank"
          rel="noreferrer"
        >
          View my work
        </a>
        <a
          className="hero__email-link"
          href={`mailto:${profile.email}`}
          target="_blank"
          rel="noreferrer"
        >
          Get in touch
        </a>
      </nav>
    </section>
  );
}
