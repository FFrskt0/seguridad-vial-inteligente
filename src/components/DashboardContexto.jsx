import { useState } from "react";

const PROBLEMA_CONTEXTO = {
  titulo: "Diagnóstico de la Red Vial Nacional del Perú (SINAC 2022–2026)",
  resumen:
    "Aunque la Red Vial Nacional alcanzó los 29,443 km y se estabilizó desde finales de 2024, el 44.3 % de la red (≈ 13,056 km) presenta estado Regular o Malo. El deterioro no es uniforme: se concentra en carreteras sin pavimentar, ejes secundarios (Ramales y Variantes), tramos no concesionados y departamentos altoandinos como Cusco, Áncash y Huánuco.",
  kpis: [
    { etiqueta: "Longitud total (jun-2026)", valor: "29,443 km", detalle: "42,525 registros evaluados" },
    { etiqueta: "Red en Buen Estado", valor: "49.8 %", detalle: "14,652 km transitables" },
    { etiqueta: "Requiere Intervención", valor: "44.3 %", detalle: "36.8 % Regular + 7.5 % Malo" },
    { etiqueta: "Depto. más crítico", valor: "Cusco", detalle: "361 km en estado Malo" },
  ],
};

const GRAFICOS_COLAB = [
  {
    id: 1,
    titulo: "Gráfico 1. Evolución de la longitud de la red vial nacional",
    tipo: "Líneas",
    imagen: "/graficos/grafico1.png",
    queMuestra: "Kilómetros totales de la red nacional en cada corte temporal.",
    lectura:
      "La red pasó de 28,997 km (dic-2022) a 29,451 km (dic-2024) y se mantiene estable en torno a 29,443 km. El reto principal pasa de construir nuevas vías a conservar las existentes.",
  },
  {
    id: 2,
    titulo: "Gráfico 2. Kilómetros de red vial según estado de transitabilidad",
    tipo: "Líneas",
    imagen: "/graficos/grafico2.png",
    queMuestra: "Evolución de los kilómetros en estado Bueno, Regular y Malo.",
    lectura:
      "Entre dic-2022 y dic-2023 los km en Bueno bajaron de 18,195 a 13,073, recuperándose lentamente hasta 14,652 km en jun-2026, mientras el estado Malo subió a 2,208 km (+35 %).",
  },
  {
    id: 3,
    titulo: "Gráfico 3. Estado actual de la red vial nacional (jun-2026)",
    tipo: "Anillo",
    imagen: "/graficos/grafico3.png",
    queMuestra: "Proporción de la red nacional en cada estado de transitabilidad.",
    lectura:
      "Solo el 49.8 % está en buen estado. El 36.8 % es Regular y el 7.5 % Malo: cerca de 13,056 km necesitan algún nivel de intervención.",
  },
  {
    id: 4,
    titulo: "Gráfico 4. Tipo de superficie de rodadura",
    tipo: "Anillo",
    imagen: "/graficos/grafico4.png",
    queMuestra: "Composición física de la superficie de las carreteras nacionales.",
    lectura:
      "El 52.7 % está pavimentado y el 25.6 % tiene asfaltado económico, pero ≈ 4,673 km (16 %) siguen siendo afirmado, trocha o sin afirmar, altamente vulnerables a lluvias y desgaste.",
  },
  {
    id: 5,
    titulo: "Gráfico 5. Top 10 departamentos con más km en estado Malo",
    tipo: "Barras horizontales",
    imagen: "/graficos/grafico5.png",
    queMuestra: "Los 10 departamentos que acumulan mayor longitud vial en mal estado.",
    lectura:
      "Cusco encabeza con 361 km, seguido de Áncash (244 km), Huánuco (214 km), Junín (213 km) y Cajamarca (168 km). Cinco regiones concentran más del 54 % de todo el mal estado del país.",
  },
  {
    id: 6,
    titulo: "Gráfico 6. Longitud de la red por tipo de eje y estado",
    tipo: "Barras apiladas",
    imagen: "/graficos/grafico6.png",
    queMuestra: "Distribución de kilómetros por clasificación de eje vial y estado.",
    lectura:
      "Los ejes Transversal (9,745 km) y Ramal (7,610 km) son los más extensos. Las Variantes presentan ≈ 58 % en Regular/Malo, mientras la Longitudinal de la Costa es la mejor conservada.",
  },
  {
    id: 7,
    titulo: "Gráfico 7. Porcentaje de la red en Regular o Malo por superficie",
    tipo: "Barras verticales",
    imagen: "/graficos/grafico7.png",
    queMuestra: "Nivel de deterioro según el material de la vía (excluyendo proyectados).",
    lectura:
      "El deterioro escala con la precariedad: pavimentado 31.3 %, asfaltado económico 54.4 %, afirmado 80.9 %, trocha 95.6 % y sin afirmar 99.8 %.",
  },
  {
    id: 8,
    titulo: "Gráfico 8. Estado según tipo de administración",
    tipo: "Barras 100 % apiladas",
    imagen: "/graficos/grafico8.png",
    queMuestra: "Comparación entre tramos concesionados y administración directa del Estado.",
    lectura:
      "Los tramos concesionados alcanzan 87.3 % en estado Bueno y solo 1.0 % en Malo; en los no concesionados (72 % de la red evaluada) solo el 39.5 % está en Bueno.",
  },
  {
    id: 9,
    titulo: "Gráfico 9. Tamaño de la red vs. kilómetros en mal estado por departamento",
    tipo: "Dispersión",
    imagen: "/graficos/grafico9.png",
    queMuestra: "Relación entre longitud total de red departamental (km) y km en estado Malo, con línea de tendencia (r = 0.82).",
    lectura:
      "Existe una correlación positiva fuerte (r = 0.82): a mayor red departamental crecen los km en mal estado, destacando Cusco (~360 km), Áncash, Huánuco y Junín por encima de la tendencia.",
  },
  {
    id: 10,
    titulo: "Gráfico 10. Distribución de la longitud de los tramos viales",
    tipo: "Histograma",
    imagen: "/graficos/grafico10.png",
    queMuestra: "Frecuencia de longitud de los tramos (km), omitiendo el 1 % más largo (> 31 km).",
    lectura:
      "Predominan tramos cortos y fragmentados (mediana de 1.40 km y promedio de 3.79 km), lo que exige micro-intervenciones focalizadas.",
  },
];

export default function DashboardContexto() {
  const [filtroTipo, setFiltroTipo] = useState("Todos");
  const [graficoActivo, setGraficoActivo] = useState(null);

  const tipos = ["Todos", ...new Set(GRAFICOS_COLAB.map((g) => g.tipo))];

  const graficosFiltrados =
    filtroTipo === "Todos"
      ? GRAFICOS_COLAB
      : GRAFICOS_COLAB.filter((g) => g.tipo === filtroTipo);

  return (
    <section className="contexto-section">
      <div className="problema-banner">
        <span className="badge">Fase 1 • Análisis Exploratorio (Colab + Matplotlib)</span>
        <h2>{PROBLEMA_CONTEXTO.titulo}</h2>
        <p>{PROBLEMA_CONTEXTO.resumen}</p>

        <div className="kpis-grid">
          {PROBLEMA_CONTEXTO.kpis.map((kpi, idx) => (
            <div key={idx} className="kpi-card">
              <span className="kpi-label">{kpi.etiqueta}</span>
              <strong className="kpi-value">{kpi.valor}</strong>
              <span className="kpi-detail">{kpi.detalle}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="filtros-bar">
        <span>Filtrar visualizaciones por tipo:</span>
        <div className="filtros-pills">
          {tipos.map((tipo) => (
            <button
              key={tipo}
              className={`pill-btn ${filtroTipo === tipo ? "active" : ""}`}
              onClick={() => setFiltroTipo(tipo)}
            >
              {tipo}
            </button>
          ))}
        </div>
      </div>

      <div className="graficos-grid">
        {graficosFiltrados.map((item) => (
          <article key={item.id} className="grafico-card">
            <div className="grafico-header">
              <span className="grafico-tag">{item.tipo}</span>
              <h3>{item.titulo}</h3>
            </div>

            <div
              className="grafico-img-wrapper"
              onClick={() => setGraficoActivo(item)}
              title="Haz clic para ampliar"
            >
              <img src={item.imagen} alt={item.titulo} loading="lazy" />
            </div>

            <div className="grafico-body">
              <p>
                <strong>Qué muestra:</strong> {item.queMuestra}
              </p>
              <p>
                <strong>Lectura clave:</strong> {item.lectura}
              </p>
            </div>
          </article>
        ))}
      </div>

      {graficoActivo && (
        <div className="modal-backdrop" onClick={() => setGraficoActivo(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setGraficoActivo(null)}>
              ✕
            </button>
            <h3>{graficoActivo.titulo}</h3>
            <img src={graficoActivo.imagen} alt={graficoActivo.titulo} />
            <p>{graficoActivo.lectura}</p>
          </div>
        </div>
      )}
    </section>
  );
}