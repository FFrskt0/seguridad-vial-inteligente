import express from "express";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Resumen oficial extraído del Colab (Corte jun-2026)
const RESUMEN_RED = {
  corte: "jun-2026",
  registrosTotales: 42525,
  kmTotales: 29443,
  estados: {
    buenoPct: 49.8,
    regularPct: 36.8,
    maloPct: 7.5,
    sinInfoPct: 5.9,
    kmIntervencion: 13056,
  },
  topDepartamentosMalEstado: [
    { departamento: "CUSCO", kmMalo: 361 },
    { departamento: "ANCASH", kmMalo: 244 },
    { departamento: "HUANUCO", kmMalo: 214 },
    { departamento: "JUNIN", kmMalo: 213 },
    { departamento: "CAJAMARCA", kmMalo: 168 },
    { departamento: "AREQUIPA", kmMalo: 167 },
    { departamento: "PUNO", kmMalo: 160 },
    { departamento: "AYACUCHO", kmMalo: 150 },
    { departamento: "PIURA", kmMalo: 105 },
    { departamento: "LIMA", kmMalo: 92 },
  ],
};

// Riesgo base por superficie (según Gráfico 7 del Colab: % en Regular o Malo)
const RIESGO_SUPERFICIE = {
  Pavimentado: 31.3,
  "Asfaltado económico": 54.4,
  Afirmado: 80.9,
  Trocha: 95.6,
  "Sin afirmar": 99.8,
};

// GET: Salud del servidor y métricas generales
app.get("/api/contexto", (req, res) => {
  res.json(RESUMEN_RED);
});

// POST: Modelo de evaluación de prioridad de mantenimiento vial
app.post("/api/evaluar-tramo", (req, res) => {
  const { departamento, superficie, eje, concesionado, longitudKm } = req.body;

  if (!departamento || !superficie || !eje || longitudKm === undefined) {
    return res.status(400).json({ error: "Faltan parámetros obligatorios del tramo." });
  }

  const km = Number(longitudKm);
  if (Number.isNaN(km) || km <= 0) {
    return res.status(400).json({ error: "La longitud en km debe ser mayor a 0." });
  }

  // Cálculo ponderado basado en los hallazgos del análisis SINAC 2022-2026
  let indiceRiesgo = RIESGO_SUPERFICIE[superficie] ?? 50;

  // Ajuste por administración (Gráfico 8: No concesionado tiene 60.5% Regular/Malo vs 12.8% concesionado)
  indiceRiesgo += concesionado ? -18 : 12;

  // Ajuste por tipo de eje (Gráfico 6: Ramal y Variante tienen mayor deterioro)
  if (eje === "Ramal" || eje === "Variante") indiceRiesgo += 8;
  if (eje === "Longitudinal de la Costa") indiceRiesgo -= 8;

  // Ajuste por concentración departamental crítica (Gráfico 5)
  const deptoCritico = RESUMEN_RED.topDepartamentosMalEstado.find(
    (d) => d.departamento === departamento.toUpperCase()
  );
  if (deptoCritico) indiceRiesgo += 7;

  // Ajuste por extensión del tramo (Gráfico 10: mediana 1.40 km, promedio 3.79 km)
  if (km > 3.79) indiceRiesgo += 5;

  indiceRiesgo = Math.max(5, Math.min(99, Number(indiceRiesgo.toFixed(1))));

  let nivel = "Bajo";
  let recomendacion = "Monitoreo preventivo rutinario.";
  if (indiceRiesgo >= 70) {
    nivel = "Crítico";
    recomendacion = "Intervención inmediata de rehabilitación y señalización de seguridad vial.";
  } else if (indiceRiesgo >= 45) {
    nivel = "Moderado";
    recomendacion = "Mantenimiento periódico y bacheo focalizado antes de temporada de lluvias.";
  }

  res.json({
    departamento,
    superficie,
    eje,
    administracion: concesionado ? "Concesionado" : "No concesionado (Estatal)",
    longitudKm: km,
    indiceRiesgo,
    nivel,
    recomendacion,
  });
});

app.listen(PORT, () => {
  console.log(`API Seguridad Vial corriendo en http://localhost:${PORT}`);
});