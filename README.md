# App web del equipo

Base de aplicación web con React y Vite. El proyecto incluye una portada adaptable, estilos iniciales y comandos para desarrollar, revisar y compilar la app.

## Requisitos

- Node.js 20.19+ o 22.12+
- npm

## Empezar

```bash
npm install
npm run dev
```

Vite mostrará en la terminal la dirección local para abrir en el navegador.

## Comandos

| Comando | Uso |
| --- | --- |
| `npm run dev` | Iniciar el servidor de desarrollo |
| `npm run lint` | Revisar el código con Oxlint |
| `npm run build` | Crear la versión de producción en `dist/` |
| `npm run preview` | Previsualizar la compilación local |

## Estructura

```text
src/
  App.jsx       Pantalla principal y contenido de ejemplo
  App.css       Estilos de la pantalla
  index.css     Estilos globales y variables
  main.jsx      Punto de entrada de React
public/         Archivos estáticos
```

## Colaborar

1. Clona el repositorio y ejecuta `npm install`.
2. Crea una rama para cada cambio: `git switch -c feature/nombre-del-cambio`.
3. Haz cambios pequeños y ejecuta `npm run lint` y `npm run build` antes de abrir un pull request.
4. Abre un pull request hacia `main` y solicita revisión del equipo.

Para publicar esta carpeta, crea un repositorio vacío en GitHub y conecta su URL:

```bash
git remote add origin https://github.com/organizacion/nombre-del-repositorio.git
git add .
git commit -m "chore: base inicial React"
git push -u origin main
```

Reemplaza la URL de ejemplo por la del repositorio del equipo. No subas claves ni archivos `.env`; usa variables de entorno locales y comparte solo un `.env.example` sin valores secretos cuando haga falta.
