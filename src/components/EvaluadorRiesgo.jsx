import { useState } from "react";

const DEPARTAMENTOS = [
  "CUSCO", "ANCASH", "HUANUCO", "JUNIN", "CAJAMARCA",
  "AREQUIPA", "PUNO", "AYACUCHO", "PIURA", "LIMA", "LA LIBERTAD", "LORETO"
];

const SUPERFICIES = [
  "Pavimentado",
  "Asfaltado económico",
  "Afirmado",
  "Trocha",
  "Sin afirmar",
];

const EJES = [
  "Transversal",
  "Ramal",
  "Longitudinal de la Sierra",
  "Variante",
  "Longitudinal de la Selva",
  "Longitudinal de la Costa",
];

export default function EvaluadorRiesgo() {
  const [form, setForm] = useState({
    departamento: "CUSCO",
    superficie: "Afirmado",
    eje: "Ramal",
    concesionado: false,
    longitudKm: 3.8,
  });

  const [resultado, setResultado] = useState(null);
  const [cargando, setCargando] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setCargando(true);

    const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:3001";

    try {
      const resp = await fetch(`${apiUrl}/api/evaluar-tramo`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!resp.ok) throw new Error("Error en respuesta del servidor");
      const data = await resp.json();
      setResultado(data);
    } catch {
      // Fallback local con la misma fórmula del backend si Express no está levantado
      const base = {
        Pavimentado: 31.3,
        "Asfaltado económico": 54.4,
        Afirmado: 80.9,
        Trocha: 95.6,
        "Sin afirmar": 99.8,
      };
      let score = (base[form.superficie] ?? 50) + (form.concesionado ? -18 : 12);
      if (form.eje === "Ramal" || form.eje === "Variante") score += 8;
      if (["CUSCO", "ANCASH", "HUANUCO", "JUNIN", "CAJAMARCA"].includes(form.departamento)) {
        score += 7;
      }
      score = Math.max(5, Math.min(99, Number(score.toFixed(1))));

      setResultado({
        ...form,
        administracion: form.concesionado ? "Concesionado" : "No concesionado (Estatal)",
        indiceRiesgo: score,
        nivel: score >= 70 ? "Crítico" : score >= 45 ? "Moderado" : "Bajo",
        recomendacion:
          score >= 70
            ? "Intervención inmediata de rehabilitación y señalización vial."
            : score >= 45
            ? "Mantenimiento periódico y bacheo focalizado."
            : "Monitoreo preventivo rutinario.",
      });
    } finally {
      setCargando(false);
    }
  };

  return (
    <section className="evaluador-section">
      <div className="evaluador-header">
        <h2>Simulador de Prioridad de Intervención Vial</h2>
        <p>
          Evalúa el nivel de vulnerabilidad de un tramo según los patrones históricos del SINAC
          (superficie, tipo de eje, administración y región).
        </p>
      </div>

      <div className="evaluador-grid">
        <form className="evaluador-form" onSubmit={handleSubmit}>
          <label>
            Departamento
            <select
              value={form.departamento}
              onChange={(e) => setForm({ ...form, departamento: e.target.value })}
            >
              {DEPARTAMENTOS.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </label>

          <label>
            Tipo de superficie
            <select
              value={form.superficie}
              onChange={(e) => setForm({ ...form, superficie: e.target.value })}
            >
              {SUPERFICIES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </label>

          <label>
            Clasificación del eje vial
            <select
              value={form.eje}
              onChange={(e) => setForm({ ...form, eje: e.target.value })}
            >
              {EJES.map((ej) => (
                <option key={ej} value={ej}>{ej}</option>
              ))}
            </select>
          </label>

          <label>
            Longitud del tramo (km)
            <input
              type="number"
              step="0.1"
              min="0.1"
              value={form.longitudKm}
              onChange={(e) => setForm({ ...form, longitudKm: Number(e.target.value) })}
              required
            />
          </label>

          <label className="checkbox-row">
            <input
              type="checkbox"
              checked={form.concesionado}
              onChange={(e) => setForm({ ...form, concesionado: e.target.checked })}
            />
            Tramo bajo administración concesionada
          </label>

          <button type="submit" className="btn-primary" disabled={cargando}>
            {cargando ? "Evaluando..." : "Evaluar riesgo del tramo"}
          </button>
        </form>

        <div className="evaluador-resultado">
          {!resultado ? (
            <div className="resultado-placeholder">
              <p>
                Configura los parámetros del tramo a la izquierda y presiona{" "}
                <strong>Evaluar riesgo del tramo</strong> para obtener el diagnóstico.
              </p>
            </div>
          ) : (
            <div className={`resultado-card nivel-${resultado.nivel.toLowerCase()}`}>
              <span className="resultado-badge">Prioridad {resultado.nivel}</span>
              <div className="resultado-score">
                <strong>{resultado.indiceRiesgo}%</strong>
                <span>Índice de vulnerabilidad vial</span>
              </div>
              <ul>
                <li><strong>Región:</strong> {resultado.departamento}</li>
                <li><strong>Superficie:</strong> {resultado.superficie}</li>
                <li><strong>Eje:</strong> {resultado.eje}</li>
                <li><strong>Gestión:</strong> {resultado.administracion}</li>
                <li><strong>Extensión:</strong> {resultado.longitudKm} km</li>
              </ul>
              <p className="resultado-rec">
                <strong>Acción sugerida:</strong> {resultado.recomendacion}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}