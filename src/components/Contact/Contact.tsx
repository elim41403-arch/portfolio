import "./Contact.css";
import { profile } from "../../data/profile";
import GitHub from "../../assets/GitHub.svg";
import LinkedIn from "../../assets/LinkedIn.svg";
import Email from "../../assets/emailIcon.svg";
import Location from "../../assets/locationIcon.svg";
import Resume from "../../assets/resumeIcon.svg";

type ContactProps = {
  variant?: "page" | "menu";
};

export default function Contact({ variant = "page" }: ContactProps) {
  const isMenu = variant === "menu";

  return (
    <section
      id={isMenu ? undefined : "contact"}
      className={`contact${isMenu ? " contact__menu" : ""}`}
    >
      {!isMenu && (
        <>
          <h2>Get in Touch</h2>
          <p>
            Interested in contacting me for an open position or want to discuss
            ideas about projects or development? Send an email or reach out
            through one of my social links below.
          </p>
        </>
      )}
      <nav className="contact__links">
        <ul className="contact__list">
          <li>
            <img src={Email} alt="Email Icon" className="contact__icon" />
            <a className="contact__list_email" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
          </li>
          <li>
            <img src={Location} alt="Location Icon" className="contact__icon" />
            <a
              className="contact__list_location"
              href={profile.locationUrl}
              target="_blank"
              rel="noreferrer"
            >
              {profile.locationText}
            </a>
          </li>
          <li>
            <img src={Resume} alt="Resume Icon" className="contact__icon" />
            <a className="contact__list_resume" href={profile.resume} download>
              Download my resume (PDF)
            </a>
          </li>
        </ul>
        <ul className="contact__socials">
          <li>
            <a href={profile.githubUrl} target="_blank" rel="noreferrer">
              <img
                src={GitHub}
                alt="GitHub Icon"
                className="contact__socials-icon"
              />
            </a>
          </li>
          <li>
            <a href={profile.linkedinUrl} target="_blank" rel="noreferrer">
              <img
                src={LinkedIn}
                alt="LinkedIn Icon"
                className="contact__socials-icon"
              />
            </a>
          </li>
        </ul>
      </nav>
    </section>
  );
}
