# Colombia Decide 2026

SPA inmersiva sobre la segunda vuelta presidencial de Colombia 2026 (Abelardo de la
Espriella vs. Iván Cepeda), construida con React, Tailwind CSS, Framer Motion,
Lucide Icons y Recharts.

## Cómo correrlo

```bash
npm install
npm run dev
```

Abre `http://localhost:5173`.

Para generar el build de producción:

```bash
npm run build
npm run preview
```

## Estructura

```
src/
  data.js              → datos electorales (Registraduría Nacional, 2026)
  App.jsx              → composición de la página
  index.css            → tokens de diseño, fuentes, glassmorphism
  components/
    Cursor.jsx          → cursor magnético con spring physics
    CountUp.jsx         → contador animado activado por viewport
    Nav.jsx             → navegación + barra de progreso de scroll
    Hero.jsx            → título cinético + estadísticas de participación
    Candidates.jsx      → comparación split-screen + panel lateral expandible
    Dashboard.jsx       → tabs: resultados (gráficas) y mecanismo de preconteo
    Timeline.jsx        → stepper vertical de las fases electorales
```

## Notas de datos

Todas las cifras (resultados de primera y segunda vuelta, participación,
abstención, departamentos ganados y ejes programáticos) provienen de cobertura
verificada de la Registraduría Nacional del Estado Civil, El Tiempo, El
Espectador, CNN en Español y Wikipedia (consultado en julio de 2026). El
resultado de la segunda vuelta (50,49 % vs. 49,51 %) corresponde al escrutinio
oficial, no al preconteo inicial de la noche electoral.

## Notas de accesibilidad y rendimiento

- Respeta `prefers-reduced-motion`.
- El cursor personalizado se desactiva automáticamente en pantallas móviles
  (`cursor: auto` bajo 768px) y usa `cursor: none` solo en desktop.
- Layout sin CLS: alturas reservadas en hero y paneles antes de animar.
