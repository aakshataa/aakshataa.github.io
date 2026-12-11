import { logos } from "../data/tech";

export function Logo({ name, big }: { name: string; big?: boolean }) {
  const l = logos[name];
  if (!l) return big && name.length <= 3 ? <span className="glyph">{name}</span> : null;
  return (
    <img
      className={`logo${l.mono ? " mono" : ""}`}
      src={l.src}
      alt=""
      width={big ? 36 : 18}
      height={big ? 36 : 18}
    />
  );
}

export function Chips({ items }: { items: string[] }) {
  return (
    <ul className="chips">
      {items.map((s) => (
        <li key={s}><Logo name={s} />{s}</li>
      ))}
    </ul>
  );
}
