# Seguridad Vial Inteligente — Red Vial Nacional (2022–2026)

Aplicación web desarrollada con **React, Express, GitHub y Vercel** que presenta el diagnóstico exploratorio de la Red Vial Nacional del Perú (MTC – SINAC 2022–2026 I Semestre) y un simulador interactivo de prioridad de mantenimiento vial.

## Funcionalidades principales
1. **Dashboard de Contexto:** Visualización e interpretación de los 10 gráficos generados en Google Colab con Matplotlib, con filtros por tipo de gráfico y vista ampliada.
2. **Evaluador de Riesgo Vial:** Formulario interactivo conectado a la API REST en Express (`POST /api/evaluar-tramo`) para estimar la vulnerabilidad de un tramo según superficie, eje vial, administración y departamento.

## Equipo de Desarrollo
- **Jazmin:** Configuración de despliegue en Vercel, integración final y documentación (`README.md`).
- **Matías:** Desarrollo del servidor backend y endpoints REST en Express (`backend/server.js`).
- **Ulises:** Integración del Dashboard de Contexto y los 10 gráficos de Matplotlib (`DashboardContexto.jsx`).
- **Carlos:** Diseño UX/UI responsivo, navegación y componente evaluador (`EvaluadorRiesgo.jsx`, `App.jsx`).

## Ejecución local

### 1. Backend (Express)
```bash
cd backend
npm install
npm start
