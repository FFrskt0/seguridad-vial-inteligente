import './App.css'

const highlights = [
  {
    number: '01',
    title: 'Una base clara',
    description:
      'Componentes y estilos iniciales listos para adaptar a las necesidades del proyecto.',
  },
  {
    number: '02',
    title: 'Hecha para colaborar',
    description:
      'Un flujo de ramas y pull requests para que el equipo avance con confianza.',
  },
  {
    number: '03',
    title: 'Lista para crecer',
    description:
      'React y Vite para desarrollar rápido y mantener una experiencia ágil.',
  },
]

function App() {
  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="Inicio">
          <span className="brand-mark" aria-hidden="true">
            f
          </span>
          <span>equipo<span className="brand-period">.</span></span>
        </a>
        <nav className="topnav" aria-label="Navegación principal">
          <a href="#inicio">Inicio</a>
          <a href="#base">La base</a>
          <a href="#comenzar">Cómo empezar</a>
        </nav>
        <a
          className="topbar-link"
          href="https://github.com/"
          target="_blank"
          rel="noreferrer"
        >
          GitHub <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> BASE PARA TU EQUIPO</p>
          <h1>Una buena idea empieza con una buena base.</h1>
          <p className="hero-description">
            Un punto de partida sencillo para crear, compartir y hacer crecer
            juntos su próxima aplicación web.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#comenzar">
              Empezar a trabajar <span aria-hidden="true">→</span>
            </a>
            <a className="text-link" href="#base">Conoce el proyecto</a>
          </div>
          <div className="hero-note">
            <span className="avatar-stack" aria-hidden="true">
              <span>e</span><span>q</span><span>+</span>
            </span>
            <span>Un espacio listo para construir en equipo</span>
          </div>
        </div>

        <div className="preview-card" aria-label="Vista previa del proyecto React">
          <div className="preview-topbar">
            <div className="window-dots" aria-hidden="true"><i /><i /><i /></div>
            <span>src / App.jsx</span>
            <span className="preview-language">JSX</span>
          </div>
          <div className="preview-content">
            <div className="preview-line"><span className="line-number">1</span><span><b>import</b> {'{'} <em>useState</em> {'}'} <b>from</b> <strong>'react'</strong></span></div>
            <div className="preview-line"><span className="line-number">2</span><span /></div>
            <div className="preview-line"><span className="line-number">3</span><span><b>function</b> <em>TuProyecto</em>() {'{'}</span></div>
            <div className="preview-line"><span className="line-number">4</span><span className="indent"><b>return</b> (</span></div>
            <div className="preview-line"><span className="line-number">5</span><span className="indent-more"><span className="bracket">&lt;</span><em>main</em> <i>className</i>=<strong>"tu-idea"</strong><span className="bracket">&gt;</span></span></div>
            <div className="preview-line"><span className="line-number">6</span><span className="indent-extra"><span className="bracket">&lt;</span><em>h1</em><span className="bracket">&gt;</span>Hola, equipo<span className="bracket">&lt;/</span><em>h1</em><span className="bracket">&gt;</span></span></div>
            <div className="preview-line"><span className="line-number">7</span><span className="indent-more"><span className="bracket">&lt;/</span><em>main</em><span className="bracket">&gt;</span></span></div>
            <div className="preview-line"><span className="line-number">8</span><span className="indent">)</span></div>
            <div className="preview-line"><span className="line-number">9</span><span>{'}'}</span></div>
          </div>
          <div className="preview-footer">
            <span><span className="status-dot" /> Todo listo para empezar</span>
            <span>React + Vite</span>
          </div>
          <div className="floating-badge"><span aria-hidden="true">✳</span> Construido juntos</div>
        </div>
        <div className="hero-decoration" aria-hidden="true" />
      </section>

      <section className="highlights section-wrap" id="base">
        <div className="section-heading">
          <p className="eyebrow">EL PUNTO DE PARTIDA</p>
          <h2>Lo esencial, desde el primer día.</h2>
          <p>Menos tiempo configurando. Más tiempo haciendo realidad sus ideas.</p>
        </div>
        <div className="highlight-grid">
          {highlights.map((item) => (
            <article className="highlight-card" key={item.number}>
              <span className="card-number">{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="start-section" id="comenzar">
        <div className="start-copy">
          <p className="eyebrow">EN MARCHA EN MINUTOS</p>
          <h2>Tu entorno, listo.</h2>
          <p>Clona el repositorio, instala las dependencias y empieza a crear.</p>
        </div>
        <div className="command-card">
          <div className="command-row"><span>01</span><code>npm install</code><span>Instala dependencias</span></div>
          <div className="command-row"><span>02</span><code>npm run dev</code><span>Inicia el servidor local</span></div>
          <div className="command-row"><span>03</span><code>npm run lint</code><span>Revisa el código</span></div>
        </div>
      </section>

      <footer className="footer">
        <a className="brand footer-brand" href="#inicio">
          <span className="brand-mark" aria-hidden="true">f</span>
          <span>equipo<span className="brand-period">.</span></span>
        </a>
        <p>Hecho para construir en equipo.</p>
        <a href="https://react.dev/" target="_blank" rel="noreferrer">React + Vite</a>
      </footer>
    </main>
  )
}

export default App
