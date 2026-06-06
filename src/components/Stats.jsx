import { useEffect, useRef, useState } from "react";
import { motion, useInView, animate } from "framer-motion";

function Counter({ to, decimals = 0, prefix = "", suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 2,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setValue(v),
    });
    return () => controls.stop();
  }, [inView, to]);

  return (
    <span ref={ref}>
      {prefix}
      {value.toLocaleString("en-US", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })}
      {suffix}
    </span>
  );
}

const stats = [
  { label: "Processed annually", node: <Counter to={2.4} decimals={1} prefix="$" suffix="B" /> },
  { label: "Uptime SLA", node: <Counter to={99.99} decimals={2} suffix="%" /> },
  { label: "Countries supported", node: <Counter to={180} suffix="+" /> },
];

export default function Stats() {
  return (
    <section id="stats" className="relative border-y border-white/5 bg-navy-800 py-24">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[120px]" />
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 sm:grid-cols-3">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: i * 0.12 }}
            className="text-center"
          >
            <div className="font-heading text-5xl font-extrabold tracking-tight text-white sm:text-6xl">
              <span className="bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent">
                {s.node}
              </span>
            </div>
            <div className="mt-3 text-sm font-medium uppercase tracking-[0.2em] text-white/45">
              {s.label}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
