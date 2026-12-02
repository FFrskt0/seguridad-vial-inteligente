import { useState } from "react";
import DashboardContexto from "./components/DashboardContexto";
import EvaluadorRiesgo from "./components/EvaluadorRiesgo";
import "./App.css";

export default function App() {
  const [vista, setVista] = useState("contexto");

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <span className="brand-dot" />
          <div>
            <h1>Seguridad Vial Inteligente</h1>
            <small>Red Vial Nacional del Perú • SINAC 2022–2026</small>
          </div>
        </div>

        <nav className="nav-tabs">
          <button
            className={vista === "contexto" ? "active" : ""}
            onClick={() => setVista("contexto")}
          >
            Dashboard de Contexto (10 Gráficos)
          </button>
          <button
            className={vista === "evaluador" ? "active" : ""}
            onClick={() => setVista("evaluador")}
          >
            Evaluador de Tramos (IA / API)
          </button>
        </nav>
      </header>

      <main className="main-container">
        {vista === "contexto" ? <DashboardContexto /> : <EvaluadorRiesgo />}
      </main>

      <footer className="footer">
        Fuente de datos: MTC – Red Vial Nacional del SINAC 2022–2026 (I Semestre) • Proyecto Grupal
      </footer>
    </div>
  );
}