import "./Skills.css";
import { skills } from "../../data/skills";

export function Skills() {
    return (
        <section className="skills">
            <h2>Skills</h2>
            <ul className="skills__catagories">
                {skills.map((group) => (
                    <li key={group.category}>
                    {group.category}
                    <ul className="skills__item-list">
                        {group.items.map((item) => (
                        <li key={item}>{item}</li>
                        ))}
                    </ul>
                    </li>
                ))}
            </ul>
        </section>
    )
}