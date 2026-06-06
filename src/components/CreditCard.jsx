import { motion } from "framer-motion";

export default function CreditCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotateX: 20 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full max-w-sm"
      style={{ perspective: 1200 }}
    >
      {/* floating animation wrapper */}
      <motion.div
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        whileHover={{ rotateY: 12, rotateX: -8, scale: 1.03 }}
        style={{ transformStyle: "preserve-3d" }}
        className="relative aspect-[1.586/1] w-full rounded-3xl border border-white/10 bg-gradient-to-br from-navy-600 via-navy-700 to-navy-900 p-6 shadow-[0_30px_80px_-20px_rgba(59,130,246,0.5)]"
      >
        {/* sheen */}
        <div className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-tr from-accent/0 via-accent/10 to-white/10" />

        <div className="flex h-full flex-col justify-between">
          <div className="flex items-start justify-between">
            <span className="font-heading text-lg font-bold tracking-tight text-white">
              NovaPay
            </span>
            <svg width="42" height="42" viewBox="0 0 48 48" fill="none" aria-hidden="true">
              <path d="M14 14c6 0 10 4 10 10s-4 10-10 10" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeLinecap="round" />
              <path d="M20 10c8 0 14 6 14 14s-6 14-14 14" stroke="rgba(255,255,255,0.25)" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>

          {/* chip */}
          <div className="h-9 w-12 rounded-md bg-gradient-to-br from-yellow-200/80 to-yellow-500/60" />

          <div>
            <div className="font-mono text-lg tracking-[0.2em] text-white/90">
              4929 •••• •••• 0142
            </div>
            <div className="mt-3 flex items-end justify-between">
              <div>
                <div className="text-[10px] uppercase tracking-widest text-white/40">
                  Card holder
                </div>
                <div className="text-sm font-medium text-white/90">L. Ademi</div>
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-widest text-white/40">
                  Expires
                </div>
                <div className="text-sm font-medium text-white/90">09 / 29</div>
              </div>
              <div className="flex">
                <span className="h-7 w-7 rounded-full bg-accent/80" />
                <span className="-ml-3 h-7 w-7 rounded-full bg-accent-light/70" />
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* reflection glow */}
      <div className="pointer-events-none absolute -bottom-10 left-1/2 h-24 w-3/4 -translate-x-1/2 rounded-full bg-accent/30 blur-3xl" />
    </motion.div>
  );
}
