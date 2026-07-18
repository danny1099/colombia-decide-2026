import { motion, useScroll } from "framer-motion";

const LINKS = [
  { href: "#candidatos", label: "Candidatos" },
  { href: "#dashboard", label: "Panel de datos" },
  { href: "#linea-de-tiempo", label: "Línea de tiempo" },
];

export default function Nav() {
  const { scrollYProgress } = useScroll();
  return (
    <>
      <motion.div
        className="fixed left-0 top-0 z-50 h-[2px] w-full origin-left bg-[var(--neon)]"
        style={{ scaleX: scrollYProgress }}
      />
      <header className="fixed left-0 top-0 z-40 flex w-full items-center justify-between px-6 py-5 md:px-14">
        <span className="font-display text-sm font-medium tracking-wide text-white">
          COLOMBIA<span className="text-[var(--neon)]">·</span>DECIDE
        </span>
        <nav className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <a
              data-cursor="magnetic"
              key={l.href}
              href={l.href}
              className="text-xs uppercase tracking-[0.2em] text-white/50 transition-colors hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </nav>
      </header>
    </>
  );
}
