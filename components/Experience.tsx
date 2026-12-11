"use client";
import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { roles } from "../data/career";
import { Chips } from "./Tech";
import Stat from "./Stat";

export default function Experience() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 70%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <ol className="chapters" ref={ref}>
      <motion.span className="progress" style={{ scaleY }} aria-hidden="true" />
      {roles.map((r) => (
        <motion.li
          key={r.id}
          className="chapter"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="meta">
            <div className="when">{r.when}</div>
            <p className="where">
              {r.orgUrl ? <a href={r.orgUrl} target="_blank" rel="noopener noreferrer">{r.org}</a> : r.org}
            </p>
            {r.advisors && r.advisors.length > 0 && (
              <p className="advisors">
                with{" "}
                {r.advisors.map((a, i) => (
                  <span key={a.name}>
                    {i > 0 && (i === r.advisors!.length - 1 ? " and " : ", ")}
                    {a.url ? <a href={a.url} target="_blank" rel="noopener noreferrer">{a.name}</a> : a.name}
                  </span>
                ))}
              </p>
            )}
          </div>
          <div className="body">
            <h4>{r.title}</h4>
            <Chips items={r.stack} />
            <p className="summary">{r.summary}</p>
            {r.stats.length > 0 && (
              <div className="stats">{r.stats.map((s) => <Stat key={s.label} {...s} />)}</div>
            )}
            {r.story && <p className="story">{r.story}</p>}
          </div>
        </motion.li>
      ))}
    </ol>
  );
}
