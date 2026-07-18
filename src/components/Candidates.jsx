import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, MapPin, User2, Vote, ChevronRight } from "lucide-react";
import { CANDIDATES } from "../data";

function Side({ candidate, active, onSelect, flip }) {
  const c = candidate;
  return (
    <motion.button
      data-cursor="magnetic"
      onClick={() => onSelect(c.id)}
      whileHover={{ scale: 1.015 }}
      whileTap={{ scale: 0.985 }}
      className={`group relative flex h-[64vh] w-full flex-col justify-end overflow-hidden rounded-3xl border p-8 text-left transition-colors duration-300 md:h-[72vh] ${
        active ? "border-white/20" : "border-white/10"
      }`}
      style={{
        background: `linear-gradient(180deg, rgba(10,10,12,0.2), rgba(10,10,12,0.9)), radial-gradient(120% 100% at ${
          flip ? "80%" : "20%"
        } 100%, ${c.accentSoft}, transparent 60%)`,
      }}
    >
      <div
        className="absolute inset-0 -z-10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: `radial-gradient(60% 50% at 50% 100%, ${c.accentGlow}, transparent 70%)` }}
      />
      <span
        className="absolute right-6 top-6 rounded-full border border-white/10 px-3 py-1 font-mono text-[11px] tracking-wide text-white/60"
      >
        {c.party}
      </span>

      <div>
        <p className="font-mono text-xs uppercase tracking-[0.3em]" style={{ color: c.accent }}>
          Candidato presidencial
        </p>
        <h3 className="mt-3 font-display text-4xl font-medium leading-[0.95] text-white md:text-5xl">
          {c.name}
        </h3>
        <p className="mt-4 max-w-sm text-sm text-white/50">{c.profession}</p>

        <div className="mt-8 flex items-end gap-8">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-white/40">2ª vuelta</p>
            <p className="font-display text-5xl font-medium" style={{ color: c.accent }}>
              {c.result_r2.pct}%
            </p>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-white/40">1ª vuelta</p>
            <p className="font-mono text-2xl text-white/70">{c.result_r1.pct}%</p>
          </div>
        </div>

        <div className="mt-6 flex items-center gap-1 text-sm font-medium text-white/70 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          Ver plan de gobierno completo <ChevronRight className="h-4 w-4" />
        </div>
      </div>
    </motion.button>
  );
}

function DetailPanel({ candidateId, onClose }) {
  const c = CANDIDATES[candidateId];
  if (!c) return null;
  return (
    <AnimatePresence>
      {c && (
        <motion.div
          className="fixed inset-0 z-50 flex justify-end"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            onClick={onClose}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 32, stiffness: 260 }}
            className="relative flex h-full w-full max-w-xl flex-col overflow-y-auto border-l border-white/10 bg-[#0D0D11] p-8 md:p-12"
          >
            <button
              data-cursor="magnetic"
              onClick={onClose}
              className="absolute right-6 top-6 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/60 transition-colors hover:border-white/30 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <p className="font-mono text-xs uppercase tracking-[0.3em]" style={{ color: c.accent }}>
              {c.party}
            </p>
            <h2 className="mt-3 font-display text-4xl font-medium leading-[0.95] text-white">
              {c.name}
            </h2>
            <p className="mt-2 text-sm text-white/50">Fórmula vicepresidencial: {c.running_mate}</p>

            <div className="mt-8 grid grid-cols-3 gap-4">
              <div className="glass-card rounded-xl p-4">
                <p className="text-[10px] uppercase tracking-wide text-white/40">1ª vuelta</p>
                <p className="mt-1 font-display text-2xl font-medium" style={{ color: c.accent }}>
                  {c.result_r1.pct}%
                </p>
                <p className="font-mono text-[11px] text-white/40">
                  {c.result_r1.votes.toLocaleString("es-CO")} votos
                </p>
              </div>
              <div className="glass-card rounded-xl p-4">
                <p className="text-[10px] uppercase tracking-wide text-white/40">2ª vuelta</p>
                <p className="mt-1 font-display text-2xl font-medium" style={{ color: c.accent }}>
                  {c.result_r2.pct}%
                </p>
                <p className="font-mono text-[11px] text-white/40">
                  {c.result_r2.votes.toLocaleString("es-CO")} votos
                </p>
              </div>
              <div className="glass-card rounded-xl p-4">
                <p className="text-[10px] uppercase tracking-wide text-white/40">Edad</p>
                <p className="mt-1 font-display text-2xl font-medium text-white">{c.age}</p>
                <p className="font-mono text-[11px] text-white/40">años</p>
              </div>
            </div>

            <div className="mt-10">
              <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-white/40">
                <Vote className="h-3.5 w-3.5" /> Plan de gobierno {c.plan_name}
              </p>
              <ul className="mt-4 space-y-3">
                {c.pillars.map((p, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.05 }}
                    className="flex items-start gap-3 rounded-xl border border-white/5 bg-white/[0.02] p-3 text-sm text-white/70"
                  >
                    <span
                      className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ backgroundColor: c.accent }}
                    />
                    {p}
                  </motion.li>
                ))}
              </ul>
            </div>

            <div className="mt-10">
              <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-white/40">
                <MapPin className="h-3.5 w-3.5" /> Principales departamentos ganados (2ª vuelta)
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {c.wins_r2.map((d) => (
                  <span
                    key={d}
                    className="rounded-full border px-3 py-1 text-xs text-white/70"
                    style={{ borderColor: c.accentSoft }}
                  >
                    {d}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-10 flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] p-4 text-xs text-white/45">
              <User2 className="h-4 w-4 shrink-0" />
              Datos del escrutinio oficial de la Registraduría Nacional del Estado Civil de Colombia, 2026.
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Candidates() {
  const [open, setOpen] = useState(null);

  return (
    <section id="candidatos" className="relative px-6 py-24 md:px-14">
      <div className="mb-12 max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--neon)]">
          Frente a frente
        </p>
        <h2 className="mt-3 font-display text-4xl font-medium text-white md:text-5xl">
          Los dos contendores del balotaje
        </h2>
        <p className="mt-4 text-white/50">
          Haz clic en cualquiera de los candidatos para abrir su ficha completa: propuestas,
          resultados detallados y departamentos ganados.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Side candidate={CANDIDATES.espriella} active={open === "espriella"} onSelect={setOpen} flip={false} />
        <Side candidate={CANDIDATES.cepeda} active={open === "cepeda"} onSelect={setOpen} flip={true} />
      </div>

      <DetailPanel candidateId={open} onClose={() => setOpen(null)} />
    </section>
  );
}
