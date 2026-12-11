"use client";
import { motion } from "motion/react";
import { projects } from "../data/career";
import { Chips } from "./Tech";
import Stat from "./Stat";

export default function Projects() {
  return (
    <div className="projects">
      {projects.map((p) => (
        <motion.article
          key={p.id}
          className="card"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="card-head">
            <h4>{p.title}</h4>
            <span className="when">{p.when}</span>
          </div>
          <p className="where">{p.tagline}</p>

          <div className="shots">
            {(p.images?.length ? p.images : [null, null]).map((src, i) => (
              <motion.div key={i} className="shot" whileHover={{ scale: 1.03, rotate: i % 2 ? 1 : -1 }}>
                {src ? <img src={src} alt={`${p.title} screenshot ${i + 1}`} /> : <div className="ph" />}
              </motion.div>
            ))}
          </div>

          <Chips items={p.stack} />
          <p className="summary">{p.summary}</p>
          {p.stats.length > 0 && (
            <div className="stats">{p.stats.map((s) => <Stat key={s.label} {...s} />)}</div>
          )}
          {p.story && <p className="story">{p.story}</p>}
        </motion.article>
      ))}
    </div>
  );
}
