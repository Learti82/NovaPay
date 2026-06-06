import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const plans = [
  {
    name: "Starter",
    tagline: "For side projects and early experiments.",
    monthly: 0,
    yearly: 0,
    cta: "Start for free",
    featured: false,
    features: [
      "Up to $10k/mo volume",
      "Standard payouts",
      "2 team members",
      "Community support",
    ],
  },
  {
    name: "Pro",
    tagline: "For growing companies scaling globally.",
    monthly: 99,
    yearly: 79,
    cta: "Get started",
    featured: true,
    features: [
      "Unlimited volume",
      "Instant global payouts",
      "Unlimited team members",
      "Fraud engine + ledger",
      "Priority support",
    ],
  },
  {
    name: "Enterprise",
    tagline: "For large platforms with custom needs.",
    monthly: null,
    yearly: null,
    cta: "Contact sales",
    featured: false,
    features: [
      "Custom pricing & rails",
      "Dedicated infrastructure",
      "SSO & audit logs",
      "99.99% uptime SLA",
      "Solutions engineer",
    ],
  },
];

function Price({ plan, yearly }) {
  if (plan.monthly === null) {
    return <span className="font-heading text-5xl font-extrabold text-white">Custom</span>;
  }
  const amount = yearly ? plan.yearly : plan.monthly;
  return (
    <div className="flex items-end gap-1">
      <span className="font-heading text-5xl font-extrabold text-white">${amount}</span>
      <span className="mb-2 text-sm text-white/50">/mo</span>
    </div>
  );
}

export default function Pricing() {
  const [yearly, setYearly] = useState(true);

  return (
    <section id="pricing" className="relative mx-auto max-w-6xl px-6 py-28">
      <div className="mx-auto mb-12 max-w-2xl text-center">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="font-heading text-4xl font-bold tracking-tight text-white sm:text-5xl"
        >
          Simple, transparent pricing
        </motion.h2>
        <p className="mt-4 text-lg text-white/60">
          Start free. Scale when you do. No hidden fees, ever.
        </p>

        {/* toggle */}
        <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 p-1">
          <button
            onClick={() => setYearly(false)}
            className={`relative rounded-full px-5 py-2 text-sm font-medium transition-colors ${
              !yearly ? "text-white" : "text-white/50"
            }`}
          >
            {!yearly && (
              <motion.span
                layoutId="toggle-pill"
                className="absolute inset-0 -z-0 rounded-full bg-accent"
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
              />
            )}
            <span className="relative z-10">Monthly</span>
          </button>
          <button
            onClick={() => setYearly(true)}
            className={`relative rounded-full px-5 py-2 text-sm font-medium transition-colors ${
              yearly ? "text-white" : "text-white/50"
            }`}
          >
            {yearly && (
              <motion.span
                layoutId="toggle-pill"
                className="absolute inset-0 -z-0 rounded-full bg-accent"
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
              />
            )}
            <span className="relative z-10 flex items-center gap-2">
              Yearly
              <span className="rounded-full bg-white/20 px-1.5 py-0.5 text-[10px] font-semibold">
                −20%
              </span>
            </span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {plans.map((plan, i) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, delay: i * 0.1 }}
            className={`relative flex flex-col rounded-2xl border p-7 ${
              plan.featured
                ? "border-accent/60 bg-navy-700/40 animate-glow lg:-mt-4 lg:mb-4"
                : "border-white/10 bg-white/[0.02]"
            }`}
          >
            {plan.featured && (
              <span className="absolute right-6 top-7 rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold text-accent-light">
                Most popular
              </span>
            )}
            <h3 className="font-heading text-xl font-bold text-white">{plan.name}</h3>
            <p className="mt-1.5 min-h-[40px] text-sm text-white/55">{plan.tagline}</p>

            <div className="mt-6 min-h-[64px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${plan.name}-${yearly}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                >
                  <Price plan={plan} yearly={yearly} />
                </motion.div>
              </AnimatePresence>
            </div>

            <a
              href="#"
              className={`mt-6 inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold transition-all ${
                plan.featured
                  ? "bg-accent text-white shadow-[0_8px_30px_-6px_rgba(59,130,246,0.7)] hover:bg-accent-light"
                  : "border border-white/15 bg-white/[0.03] text-white hover:border-white/30 hover:bg-white/[0.06]"
              }`}
            >
              {plan.cta}
            </a>

            <ul className="mt-7 space-y-3">
              {plan.features.map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm text-white/70">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="mt-0.5 shrink-0 text-accent-light">
                    <circle cx="12" cy="12" r="10" fill="currentColor" opacity="0.15" />
                    <path d="M8 12l3 3 5-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {f}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
