// Datos verificados: Registraduría Nacional del Estado Civil de Colombia, 2026
// Fuentes: El Tiempo, El Espectador, CNN en Español, Wikipedia (consultado jul. 2026)

export const CANDIDATES = {
  espriella: {
    id: "espriella",
    name: "Abelardo de la Espriella",
    party: "Movimiento Defensores de la Patria",
    running_mate: "José Manuel Restrepo",
    age: 47,
    profession: "Abogado, fundador de firma con sede en Colombia y Miami",
    slogan: "País Milagro",
    plan_name: '"El milagro de los nunca"',
    accent: "#C81E3A",
    accentSoft: "rgba(200,30,58,0.16)",
    accentGlow: "rgba(232,60,90,0.55)",
    result_r1: { votes: 10361413, pct: 43.74 },
    result_r2: { votes: 12959542, pct: 50.49 },
    pillars: [
      "Seguridad y orden público: plan de choque de 90 días, 'Plan Colombia II' con EE. UU. e Israel",
      "10 megacárceles para reclusión de responsables de delitos graves",
      "Reducción del aparato estatal en 40% (fusión de agencias, fin de la 'nómina paralela')",
      "Plan de choque de $10 billones para estabilizar el sistema de salud en 90 días",
      "Meta de crecimiento económico sostenido superior al 7% anual",
      "Erradicación de 330.000 hectáreas de coca (fumigación aérea, extradición, extinción de dominio)",
      "Reactivación de exploración de petróleo y gas, impulso al fracking",
    ],
    wins_r2: ["Antioquia", "Norte de Santander", "Arauca", "Quindío", "Meta"],
  },
  cepeda: {
    id: "cepeda",
    name: "Iván Cepeda",
    party: "Pacto Histórico",
    running_mate: "Aida Quilcué",
    age: 63,
    profession: "Senador de la República, defensor de derechos humanos",
    slogan: "El poder de la verdad",
    plan_name: '"El poder de la verdad" (tres revoluciones)',
    accent: "#7C3AED",
    accentSoft: "rgba(124,58,237,0.16)",
    accentGlow: "rgba(16,185,129,0.5)",
    result_r1: { votes: 9688245, pct: 40.90 },
    result_r2: { votes: 12708712, pct: 49.51 },
    pillars: [
      "Revolución ética: Sistema Nacional contra la Macrocorrupción, alertas tempranas y monitoreo del gasto público",
      "Revolución económica y social: reforma agraria, formalización masiva de tierras",
      "30.000 km de vías terciarias ('vías para la paz')",
      "Fortalecimiento de la universidad pública gratuita en territorios excluidos",
      "Ampliación de transferencias monetarias a adultos mayores",
      "Plena independencia judicial y fortalecimiento de la justicia ordinaria",
      "Transición energética ordenada junto a estabilidad macroeconómica",
    ],
    wins_r2: ["Nariño", "Putumayo", "Amazonas", "Chocó", "Bogotá"],
  },
};

export const TURNOUT = {
  r1: { pct: 57.63, voters: 23872186, abstention: 42.10 },
  r2: { pct: 63.59, voters: 26270497, abstention: 36.58 },
  census: 41421973,
};

export const TIMELINE = [
  {
    id: "consultas",
    title: "Consultas interpartidistas",
    date: "8 de marzo de 2026",
    description:
      "Los partidos y movimientos definen a sus candidatos únicos de cara a la primera vuelta mediante consultas populares internas o interpartidistas.",
  },
  {
    id: "primera",
    title: "Primera vuelta",
    date: "31 de mayo de 2026",
    description:
      "Ningún candidato supera el 50%+1 de los votos válidos: De la Espriella obtiene 43,74% y Cepeda 40,90%, por lo que ambos avanzan a segunda vuelta.",
  },
  {
    id: "segunda",
    title: "Segunda vuelta",
    date: "21 de junio de 2026",
    description:
      "Balotaje entre De la Espriella y Cepeda. Participación histórica del 63,59%, la más alta registrada en un balotaje presidencial colombiano.",
  },
  {
    id: "escrutinio",
    title: "Escrutinio oficial",
    date: "22–29 de junio de 2026",
    description:
      "La Registraduría adelanta el escrutinio municipal, departamental y nacional. La diferencia entre el preconteo y el resultado definitivo fue inferior al 0,7%.",
  },
  {
    id: "posesion",
    title: "Posesión presidencial",
    date: "7 de agosto de 2026",
    description:
      "Abelardo de la Espriella asume la Presidencia de la República para el período 2026–2030, sucediendo a Gustavo Petro.",
  },
];

export const PRECOUNT_STEPS = [
  {
    title: "Cierre de mesas",
    detail:
      "A las 4:00 p.m. cierran las mesas de votación y los jurados inician el conteo manual de votos frente a testigos electorales.",
  },
  {
    title: "Diligenciamiento del formulario E-14",
    detail:
      "Cada jurado consigna los resultados de su mesa en el formulario E-14, firmado por los jurados y testigos presentes.",
  },
  {
    title: "Transmisión del preconteo",
    detail:
      "El formulario se fotografía y transmite electrónicamente a la Registraduría, que publica boletines actualizados cada 5 minutos.",
  },
  {
    title: "Boletines públicos",
    detail:
      "La ciudadanía sigue el avance en vivo por mesas informadas (%), sin que este resultado sea aún oficial ni vinculante.",
  },
  {
    title: "Escrutinio municipal, departamental y nacional",
    detail:
      "Las comisiones escrutadoras cotejan las actas E-14 contra las E-24 en tres niveles sucesivos para producir el resultado definitivo.",
  },
  {
    title: "Declaratoria de elección",
    detail:
      "El Consejo Nacional Electoral formaliza el resultado y expide la credencial al presidente electo.",
  },
];
