"use client";
import { useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";

export default function Hero() {
  const [noteOpen, setNoteOpen] = useState(false);
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-1, 1], [-7, 7]), { stiffness: 120, damping: 16 });
  const rotateX = useSpring(useTransform(my, [-1, 1], [7, -7]), { stiffness: 120, damping: 16 });

  const from = <T,>(v: T) => (reduce ? false : v);
  const rise = (delay: number) => ({
    initial: from({ opacity: 0, y: 18 }),
    animate: { opacity: 1, y: 0 },
    transition: { delay, duration: 0.6, ease: "easeOut" as const },
  });

  function onMove(e: React.MouseEvent) {
    if (reduce) return;
    mx.set((e.clientX / innerWidth) * 2 - 1);
    my.set((e.clientY / innerHeight) * 2 - 1);
  }

  return (
    <section className="hero" onMouseMove={onMove}>
      <div className="hero-text">
        <motion.p className="hi" {...rise(0)}>Hi, I’m</motion.p>
        <motion.h1
          className="wordmark"
          role="img"
          aria-label="Akshata"
          initial={from({ clipPath: "inset(0 100% 0 0)" })}
          animate={{ clipPath: "inset(0 0% 0 0)" }}
          transition={{ delay: 0.2, duration: 1.1, ease: [0.65, 0, 0.35, 1] }}
        />
        <motion.p className="tagline" {...rise(0.9)}>
          a computer science student from <strong>Toronto, Canada</strong>
        </motion.p>
        <motion.div {...rise(1.1)}>
          <a className="btn" href="#dev">See my experience</a>
        </motion.div>
      </div>

      <motion.figure
        className={`photo${noteOpen ? " is-note-open" : ""}`}
        initial={from({ y: -70, opacity: 0, rotate: -6 })}
        animate={{ y: 0, opacity: 1, rotate: 2 }}
        transition={{ type: "spring", stiffness: 90, damping: 12, delay: 0.4 }}
        style={{ rotateX, rotateY, transformPerspective: 800 }}
      >
        <button
          className="tape"
          type="button"
          aria-label={noteOpen ? "Hide the note and put the tape back" : "Lift the tape to reveal a note"}
          aria-pressed={noteOpen}
          onClick={() => setNoteOpen((current) => !current)}
        />
        <img src="/assets/akshata.png" alt="Portrait of Akshata" width={1200} height={934} />
        <aside className="photo-note" aria-hidden={!noteOpen}>
          <span className="note-fold" aria-hidden="true" />
          <span className="note-message">welcome :)</span>
        </aside>
      </motion.figure>
    </section>
  );
}
