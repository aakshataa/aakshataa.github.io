"use client";
import { motion } from "motion/react";
import type { Stat as StatType } from "../data/career";

export default function Stat({ to, prefix = "", suffix = "", label }: StatType) {
  return (
    <motion.div
      className="stat"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.5 }}
    >
      <span className="num">
        <motion.i
          className="swipe"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.5, ease: "easeOut" }}
        />
        <b>{prefix}{to.toLocaleString("en-US")}{suffix}</b>
      </span>
      <span className="lab">{label}</span>
    </motion.div>
  );
}
