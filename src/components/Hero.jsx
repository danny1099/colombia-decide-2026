import { motion } from "framer-motion";
import { ArrowDownRight, Radio } from "lucide-react";
import CountUp from "./CountUp";
import { TURNOUT, CANDIDATES } from "../data";

const title = "COLOMBIA DECIDE";

function KineticWord({ text, delay = 0 }) {
  return (
    <span className="inline-flex overflow-hidden">
      {text.split("").map((ch, i) => (
        <motion.span
          key={i}
          initial={{ y: "110%", rotate: 6 }}
          animate={{ y: "0%", rotate: 0 }}
          transition={{
            delay: delay + i * 0.035,
            duration: 0.7,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="inline-block"
        >
          {ch === " " ? "\u00A0" : ch}
        </motion.span>
      ))}
    </span>
  );
}

export default function Hero() {
  return (
    <section className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden px-6 pb-10 pt-28 md:px-14">
      {/* ambient grid + glow */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:64px_64px]" />
        <div
          className="absolute left-1/2 top-[-10%] h-[520px] w-[520px] -translate-x-1/2 rounded-full opacity-40 blur-[120px]"
          style={{ background: `radial-gradient(circle, ${CANDIDATES.espriella.accent}55, transparent 70%)` }}
        />
        <div
          className="absolute right-[8%] top-[30%] h-[420px] w-[420px] rounded-full opacity-30 blur-[120px]"
          style={{ background: `radial-gradient(circle, ${CANDIDATES.cepeda.accent}55, transparent 70%)` }}
        />
      </div>

      <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-white/50">
        <span className="flex items-center gap-2">
          <Radio className="h-3.5 w-3.5 text-[var(--neon)]" />
          Registraduría Nacional · Segunda vuelta 2026
        </span>
        <span className="hidden md:block">Bogotá, D.C.</span>
      </div>

      <div>
        <h1 className="font-display text-[13vw] font-medium leading-[0.86] tracking-tighter text-white md:text-[7.2vw]">
          <KineticWord text={title} />
          <br />
          <span className="text-[var(--neon)]">
            <KineticWord text="2026" delay={0.5} />
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.7 }}
          className="mt-6 max-w-xl font-mono text-sm text-white/60 md:text-base"
        >
          Un balotaje histórico entre Abelardo de la Espriella e Iván Cepeda definió al
          sucesor de Gustavo Petro en la elección más participativa de la historia reciente
          del país.
        </motion.p>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-3">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card col-span-1 flex flex-col justify-between rounded-2xl p-6 md:col-span-2"
        >
          <div className="flex items-center justify-between">
            <p className="text-xs uppercase tracking-[0.25em] text-white/45">
              Participación · segunda vuelta
            </p>
            <span className="rounded-full border border-white/10 px-2 py-0.5 text-[10px] text-white/50">
              Récord histórico
            </span>
          </div>
          <div className="mt-6 flex items-end gap-3">
            <CountUp
              value={TURNOUT.r2.pct}
              decimals={2}
              suffix="%"
              className="font-display text-6xl font-medium text-white md:text-7xl"
            />
            <span className="mb-2 font-mono text-xs text-white/40">
              vs. {TURNOUT.r1.pct}% en primera vuelta
            </span>
          </div>
          <div className="mt-6 h-1.5 w-full overflow-hidden rounded-full bg-white/5">
            <motion.div
              className="h-full rounded-full bg-[var(--neon)]"
              initial={{ width: 0 }}
              whileInView={{ width: `${TURNOUT.r2.pct}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, ease: "easeOut" }}
            />
          </div>
          <p className="mt-3 font-mono text-[11px] text-white/40">
            {TURNOUT.r2.voters.toLocaleString("es-CO")} de {TURNOUT.census.toLocaleString("es-CO")}{" "}
            ciudadanos habilitados acudieron a las urnas · abstención {TURNOUT.r2.abstention}%
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="glass-card flex flex-col justify-between rounded-2xl p-6"
        >
          <p className="text-xs uppercase tracking-[0.25em] text-white/45">Margen final</p>
          <div className="mt-4 space-y-3">
            {Object.values(CANDIDATES).map((c) => (
              <div key={c.id} className="flex items-center justify-between">
                <span className="truncate pr-2 text-sm text-white/70">{c.name.split(" ").slice(-1)}</span>
                <span
                  className="font-mono text-lg font-semibold"
                  style={{ color: c.accent }}
                >
                  {c.result_r2.pct}%
                </span>
              </div>
            ))}
          </div>
          <p className="mt-4 font-mono text-[11px] text-white/40">
            Diferencia de 251.870 votos · resultado del escrutinio oficial
          </p>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="mt-10 flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-white/35"
      >
        <ArrowDownRight className="h-3.5 w-3.5" />
        Desplázate para comparar a los candidatos
      </motion.div>
    </section>
  );
}
