import { logos } from "../data/tech";

const items = ["Python", "TypeScript", "React", "Next.js", "Angular", "Node.js", "Django", "PyTorch", "Postgres", "Databricks", "MCP", "MongoDB", "Azure", "Firebase", "Git", "Jest"];

export default function Marquee() {
  return (
    <div className="marquee">
      <div className="marquee-track">
        {[...items, ...items].map((n, i) => (
          <span className="marquee-item" key={`${n}-${i}`}>
            <img
              className={`logo${logos[n].mono ? " mono" : ""}`}
              src={logos[n].src}
              alt={n}
              title={n}
              height={30}
            />
            <span className="marquee-name" role="tooltip">{n}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
