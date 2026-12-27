"use client";
import { motion, MotionConfig } from "framer-motion";

export function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="wrap grid gap-8 border-t border-line py-20 md:grid-cols-[240px_1fr] md:py-28">
      <h2 className="self-start md:sticky md:top-24 text-2xl font-medium tracking-tight">{title}</h2>
      <MotionConfig reducedMotion="user">
        <motion.div initial={{ y: 12 }} whileInView={{ y: 0 }} viewport={{ once: true, amount: 0.05 }}>{children}</motion.div>
      </MotionConfig>
    </section>
  );
}
