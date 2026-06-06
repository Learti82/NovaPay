const companies = ["Vertex", "Lumio", "Northwind", "Quanta", "Helix", "Orbital"];

function LogoMark({ name }) {
  return (
    <div className="flex shrink-0 items-center gap-2 px-10 text-white/40 transition-colors hover:text-white/70">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
        <path d="M8 12h8M12 8v8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
      <span className="font-heading text-xl font-semibold tracking-tight">
        {name}
      </span>
    </div>
  );
}

export default function Logos() {
  return (
    <section className="relative border-y border-white/5 bg-navy-900 py-14">
      <p className="mb-8 text-center text-xs font-medium uppercase tracking-[0.3em] text-white/40">
        Trusted by fast-moving teams worldwide
      </p>

      <div className="relative overflow-hidden">
        {/* edge fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-32 bg-gradient-to-r from-navy-900 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-32 bg-gradient-to-l from-navy-900 to-transparent" />

        <div className="flex w-max animate-marquee">
          {[...companies, ...companies].map((name, i) => (
            <LogoMark key={i} name={name} />
          ))}
        </div>
      </div>
    </section>
  );
}
