import Cursor from "./components/Cursor";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Candidates from "./components/Candidates";
import Dashboard from "./components/Dashboard";
import Timeline from "./components/Timeline";

export default function App() {
  return (
    <div className="min-h-screen bg-[#0A0A0C] text-white selection:bg-[var(--neon)]/30">
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <Candidates />
        <Dashboard />
        <Timeline />
      </main>
      <footer className="border-t border-white/5 px-6 py-10 text-xs text-white/35 md:px-14">
        <p>
          Fuente de datos: Registraduría Nacional del Estado Civil de Colombia · escrutinio
          oficial de la segunda vuelta presidencial, junio de 2026.
        </p>
      </footer>
    </div>
  );
}
