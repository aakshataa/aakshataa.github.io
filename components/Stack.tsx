import { skills } from "../data/tech";
import { Logo } from "./Tech";

export default function Stack() {
  return (
    <div className="stack">
      {skills.map((g) => (
        <div key={g.title}>
          <h4>{g.title}</h4>
          <ul className="tiles">
            {g.items.map((n) => (
              <li key={n} className="tile">
                <Logo name={n} big />
                <span>{n}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
