"use client";
import { animate, motion, useInView, MotionConfig } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

export const Motion = ({ children }: { children: ReactNode }) => <MotionConfig reducedMotion="user">{children}</MotionConfig>;

export function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  return <motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay }}>{children}</motion.div>;
}

export function Counter({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!seen) return;
    const a = animate(0, to, { duration: 1.6, onUpdate: v => setN(Math.round(v)) });
    return () => a.stop();
  }, [seen, to]);
  return <span ref={ref}>{n.toLocaleString("en-IN")}</span>;
}

export function Banner() {
  return (
    <motion.section initial={{ scale: 0.92, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} className="bg-sun py-16 text-center text-navy">
      <h2 className="mb-5 text-4xl">Admissions open 2027–28</h2>
      <a href="/admissions" className="inline-block rounded-full bg-navy px-6 py-3 font-semibold text-white">Admission enquiry</a>
    </motion.section>
  );
}
