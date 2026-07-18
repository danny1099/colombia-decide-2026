import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
  LabelList,
} from "recharts";
import { RadioTower, FileCheck2, ClipboardCheck, Gavel, Timer, ScanLine } from "lucide-react";
import { CANDIDATES, PRECOUNT_STEPS } from "../data";

const chartData = [
  {
    name: "1ª vuelta",
    Espriella: CANDIDATES.espriella.result_r1.pct,
    Cepeda: CANDIDATES.cepeda.result_r1.pct,
  },
  {
    name: "2ª vuelta",
    Espriella: CANDIDATES.espriella.result_r2.pct,
    Cepeda: CANDIDATES.cepeda.result_r2.pct,
  },
];

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass-card rounded-lg px-4 py-3 text-xs">
      <p className="mb-1 font-mono uppercase tracking-wide text-white/40">{label}</p>
      {payload.map((p) => (
        <p key={p.dataKey} className="font-mono" style={{ color: p.color }}>
          {p.dataKey}: {p.value}%
        </p>
      ))}
    </div>
  );
}

function ResultsTab() {
  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
      <div className="glass-card rounded-2xl p-6 lg:col-span-3">
        <p className="mb-6 font-mono text-xs uppercase tracking-[0.25em] text-white/40">
          Resultados por vuelta (% de votos válidos)
        </p>
        <ResponsiveContainer width="100%" height={320}>
          <BarChart data={chartData} barGap={10} margin={{ top: 20, right: 10, left: -20, bottom: 0 }}>
            <XAxis dataKey="name" stroke="rgba(255,255,255,0.35)" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="rgba(255,255,255,0.25)" fontSize={11} tickLine={false} axisLine={false} domain={[0, 60]} />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(255,255,255,0.03)" }} />
            <Bar dataKey="Espriella" radius={[6, 6, 0, 0]} maxBarSize={54}>
              {chartData.map((_, i) => (
                <Cell key={i} fill={CANDIDATES.espriella.accent} />
              ))}
              <LabelList dataKey="Espriella" position="top" fill="#fff" fontSize={12} formatter={(v) => `${v}%`} />
            </Bar>
            <Bar dataKey="Cepeda" radius={[6, 6, 0, 0]} maxBarSize={54}>
              {chartData.map((_, i) => (
                <Cell key={i} fill={CANDIDATES.cepeda.accent} />
              ))}
              <LabelList dataKey="Cepeda" position="top" fill="#fff" fontSize={12} formatter={(v) => `${v}%`} />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
        <div className="mt-2 flex gap-6 text-xs text-white/50">
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full" style={{ background: CANDIDATES.espriella.accent }} />
            De la Espriella
          </span>
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full" style={{ background: CANDIDATES.cepeda.accent }} />
            Cepeda
          </span>
        </div>
      </div>

      <div className="glass-card flex flex-col justify-center rounded-2xl p-6 lg:col-span-2">
        <p className="mb-6 font-mono text-xs uppercase tracking-[0.25em] text-white/40">
          Margen final de la 2ª vuelta
        </p>
        <RadialSplit
          a={{ pct: CANDIDATES.espriella.result_r2.pct, color: CANDIDATES.espriella.accent, label: "Espriella" }}
          b={{ pct: CANDIDATES.cepeda.result_r2.pct, color: CANDIDATES.cepeda.accent, label: "Cepeda" }}
        />
        <p className="mt-6 text-center font-mono text-[11px] text-white/40">
          Diferencia de 251.870 votos sobre 26.270.497 sufragantes
        </p>
      </div>
    </div>
  );
}

function RadialSplit({ a, b }) {
  const r = 78;
  const circumference = 2 * Math.PI * r;
  const aLen = (a.pct / 100) * circumference;
  return (
    <div className="relative mx-auto flex h-64 w-64 items-center justify-center">
      <svg viewBox="0 0 200 200" className="h-full w-full -rotate-90">
        <circle cx="100" cy="100" r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="16" />
        <motion.circle
          cx="100"
          cy="100"
          r={r}
          fill="none"
          stroke={b.color}
          strokeWidth="16"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          whileInView={{ strokeDashoffset: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: "easeOut" }}
        />
        <motion.circle
          cx="100"
          cy="100"
          r={r}
          fill="none"
          stroke={a.color}
          strokeWidth="16"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          whileInView={{ strokeDashoffset: circumference - aLen }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: "easeOut" }}
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="font-display text-4xl font-medium text-white">{a.pct}%</span>
        <span className="font-mono text-xs text-white/40">vs {b.pct}%</span>
      </div>
    </div>
  );
}

const icons = [RadioTower, FileCheck2, ScanLine, Timer, ClipboardCheck, Gavel];

function MechanismTab() {
  const [step, setStep] = useState(0);
  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
      <div className="lg:col-span-2">
        <p className="mb-6 font-mono text-xs uppercase tracking-[0.25em] text-white/40">
          El mecanismo de preconteo
        </p>
        <div className="space-y-2">
          {PRECOUNT_STEPS.map((s, i) => {
            const Icon = icons[i];
            const active = step === i;
            return (
              <button
                data-cursor="magnetic"
                key={s.title}
                onClick={() => setStep(i)}
                className={`flex w-full items-center gap-4 rounded-xl border p-4 text-left transition-all duration-300 ${
                  active
                    ? "border-[var(--neon)]/50 bg-[var(--neon)]/[0.06]"
                    : "border-white/5 bg-white/[0.02] hover:border-white/15"
                }`}
              >
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border ${
                    active ? "border-[var(--neon)] text-[var(--neon)]" : "border-white/15 text-white/40"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-medium text-white/85">{s.title}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="glass-card relative flex min-h-[320px] flex-col justify-center overflow-hidden rounded-2xl p-8 lg:col-span-3">
        <div className="pointer-events-none absolute -right-10 -top-10 h-52 w-52 rounded-full bg-[var(--neon)]/10 blur-3xl" />
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
          >
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--neon)]">
              Paso {step + 1} de {PRECOUNT_STEPS.length}
            </p>
            <h3 className="mt-3 font-display text-3xl font-medium text-white">
              {PRECOUNT_STEPS[step].title}
            </h3>
            <p className="mt-4 max-w-md text-white/60">{PRECOUNT_STEPS[step].detail}</p>
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 flex items-center gap-1">
          {PRECOUNT_STEPS.map((_, i) => (
            <span
              key={i}
              className="h-1 flex-1 rounded-full transition-colors duration-300"
              style={{ background: i <= step ? "var(--neon)" : "rgba(255,255,255,0.08)" }}
            />
          ))}
        </div>
        <p className="mt-3 font-mono text-[11px] text-white/35">
          Boletines públicos actualizados cada 5 minutos durante la jornada de escrutinio.
        </p>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const [tab, setTab] = useState("resultados");
  return (
    <section id="dashboard" className="relative px-6 py-24 md:px-14">
      <div className="mb-10 max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--neon)]">
          Panel de datos
        </p>
        <h2 className="mt-3 font-display text-4xl font-medium text-white md:text-5xl">
          La jornada, en cifras
        </h2>
      </div>

      <div className="mb-10 inline-flex rounded-full border border-white/10 bg-white/[0.02] p-1">
        {[
          { id: "resultados", label: "Resultados en vivo" },
          { id: "mecanismo", label: "Mecanismo de preconteo" },
        ].map((t) => (
          <button
            data-cursor="magnetic"
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`relative rounded-full px-5 py-2 text-sm font-medium transition-colors duration-300 ${
              tab === t.id ? "text-black" : "text-white/60 hover:text-white"
            }`}
          >
            {tab === t.id && (
              <motion.span
                layoutId="tab-pill"
                className="absolute inset-0 rounded-full bg-[var(--neon)]"
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
              />
            )}
            <span className="relative z-10">{t.label}</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.4 }}
        >
          {tab === "resultados" ? <ResultsTab /> : <MechanismTab />}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
