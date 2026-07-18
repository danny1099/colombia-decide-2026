import { motion } from "framer-motion";
import { TIMELINE } from "../data";

export default function Timeline() {
  return (
    <section id="linea-de-tiempo" className="relative px-6 py-24 md:px-14">
      <div className="mb-14 max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--neon)]">
          Anatomía del proceso
        </p>
        <h2 className="mt-3 font-display text-4xl font-medium text-white md:text-5xl">
          Las fases de la elección
        </h2>
      </div>

      <div className="relative ml-3 border-l border-white/10 md:ml-6">
        {TIMELINE.map((step, i) => (
          <motion.div
            key={step.id}
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-15% 0px" }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            className="relative pb-14 pl-8 last:pb-0 md:pl-12"
          >
            <span className="absolute -left-[7px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-[var(--neon)] bg-[#0A0A0C]" />
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/40">{step.date}</p>
            <h3 className="mt-2 font-display text-2xl font-medium text-white md:text-3xl">
              {step.title}
            </h3>
            <p className="mt-3 max-w-2xl text-white/55">{step.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
