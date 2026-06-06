import { motion } from "framer-motion";

const Icon = ({ path }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    {path}
  </svg>
);

const features = [
  {
    title: "Global payouts",
    desc: "Send money to 180+ countries with automatic FX and local rails. One API, every currency.",
    icon: <Icon path={<><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a15 15 0 010 18M12 3a15 15 0 000 18" /></>} />,
    wide: false,
  },
  {
    title: "Bank-grade security",
    desc: "PCI-DSS Level 1, SOC 2 Type II, and end-to-end encryption baked into every transaction.",
    icon: <Icon path={<><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" /><path d="M9 12l2 2 4-4" /></>} />,
    wide: false,
  },
  {
    title: "Real-time ledger & insights",
    desc: "A double-entry ledger updated in milliseconds, with dashboards and webhooks that keep your finance team in perfect sync across every market you operate in.",
    icon: <Icon path={<><path d="M3 3v18h18" /><path d="M7 14l3-3 3 3 5-6" /></>} />,
    wide: true,
  },
  {
    title: "Smart fraud engine",
    desc: "ML models score every payment in 30ms, blocking fraud while approving more good transactions.",
    icon: <Icon path={<><path d="M12 2a10 10 0 100 20 10 10 0 000-20z" /><path d="M12 8v4M12 16h.01" /></>} />,
    wide: false,
  },
  {
    title: "Developer first",
    desc: "Clean SDKs, idempotent endpoints, and sandbox keys in 60 seconds. Ship before lunch.",
    icon: <Icon path={<><path d="M8 9l-4 3 4 3M16 9l4 3-4 3M13 6l-2 12" /></>} />,
    wide: false,
  },
];

const card = {
  hidden: { opacity: 0, y: 28 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Features() {
  return (
    <section id="features" className="relative mx-auto max-w-6xl px-6 py-28">
      <div className="mx-auto mb-16 max-w-2xl text-center">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="font-heading text-4xl font-bold tracking-tight text-white sm:text-5xl"
        >
          Everything you need to move money
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-4 text-lg text-white/60"
        >
          A complete financial stack — engineered for scale, designed for speed.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            custom={i}
            variants={card}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className={`gradient-border group ${f.wide ? "lg:col-span-2" : ""}`}
          >
            <div className="gradient-border-inner flex h-full flex-col p-7">
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-accent/30 bg-accent/10 text-accent-light transition-colors group-hover:bg-accent/20">
                {f.icon}
              </div>
              <h3 className="font-heading text-xl font-semibold text-white">
                {f.title}
              </h3>
              <p className="mt-2.5 max-w-md text-[15px] leading-relaxed text-white/55">
                {f.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
