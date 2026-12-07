import React from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDown,
  ArrowUpRight,
  Braces,
  Code2,
  Database,
  Github,
  Hexagon,
  Layers3,
  Mail,
  Menu,
  Server,
  TerminalSquare,
  X,
} from "lucide-react";
import "./styles.css";

const projects = [
  {
    index: "01",
    title: "NEXUS / E-COMMERCE",
    type: "FULL STACK",
    year: "2024",
    description:
      "Plataforma de comercio digital con una experiencia de compra veloz, inventario en tiempo real y una interfaz brutalista.",
    tags: ["React", "Node.js", "PostgreSQL"],
    tone: "red",
  },
  {
    index: "02",
    title: "NIGHT CITY API",
    type: "BACKEND",
    year: "2024",
    description:
      "API REST de alto rendimiento para gestionar datos urbanos, usuarios y rutas con autenticación segura.",
    tags: ["Java", "Spring", "PostgreSQL"],
    tone: "dark",
  },
  {
    index: "03",
    title: "SIGNAL / DASHBOARD",
    type: "FRONTEND",
    year: "2023",
    description:
      "Panel de inteligencia visual que convierte grandes volúmenes de datos en decisiones claras y accionables.",
    tags: ["JavaScript", "CSS", "Chart.js"],
    tone: "light",
  },
  {
    index: "04",
    title: "GHOST PROTOCOL",
    type: "EXPERIMENTO",
    year: "2023",
    description:
      "Experiencia web generativa donde tipografía, sonido y movimiento responden al comportamiento del usuario.",
    tags: ["Canvas", "Web Audio", "GSAP"],
    tone: "grid",
  },
];

const skills = [
  { name: "HTML", level: 95, icon: Code2 },
  { name: "CSS", level: 90, icon: Layers3 },
  { name: "JavaScript", level: 88, icon: Braces },
  { name: "Node.js", level: 82, icon: Server },
  { name: "Java", level: 78, icon: TerminalSquare },
  { name: "PostgreSQL", level: 84, icon: Database },
];

function Logo() {
  return (
    <div className="logo" aria-label="Alex, desarrollador">
      <span className="logo-mark">L</span>
      <span className="logo-copy">
        LEO<span>.DEV</span>
      </span>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const year = new Date().getFullYear();

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="app">
      <div className="noise" aria-hidden="true" />
      <header className="site-header">
        <a className="logo-link" href="#inicio" aria-label="Volver al inicio">
          <Logo />
        </a>
        <nav className={menuOpen ? "nav open" : "nav"} aria-label="Navegación principal">
          <a href="#sobre-mi" onClick={closeMenu}>
            <span>01</span> Sobre mí
          </a>
          <a href="#proyectos" onClick={closeMenu}>
            <span>02</span> Proyectos
          </a>
          <a href="#habilidades" onClick={closeMenu}>
            <span>03</span> Habilidades
          </a>
          <a className="nav-contact" href="mailto:gleoneider@gmail.com" onClick={closeMenu}>
            Iniciar contacto <ArrowUpRight size={15} />
          </a>
        </nav>
        <button
          className="menu-button"
          type="button"
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-rail" aria-hidden="true">
            <span>ESTADO: DISPONIBLE</span>
            <span>LOC: 19.4326° N</span>
          </div>
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="status-dot" />
              DESARROLLADOR FULL STACK
            </div>
            <h1>
              CÓDIGO PARA
              <span className="outline">UN FUTURO</span>
              <span className="glitch" data-text="IMPOSIBLE.">
                IMPOSIBLE.
              </span>
            </h1>
            <p>
              Diseño y construyo experiencias digitales que viven en la intersección entre tecnología,
              creatividad y propósito.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#proyectos">
                Explorar proyectos <ArrowDown size={17} />
              </a>
              <a className="text-link" href="#sobre-mi">
                Conocer mi historia <span>↗</span>
              </a>
            </div>
          </div>
          <div className="hero-visual" aria-hidden="true">
            <div className="target target-one" />
            <div className="target target-two" />
            <div className="hero-code">A_77</div>
            <div className="hero-slash" />
            <div className="crosshair">+</div>
          </div>
          <div className="scroll-note">
            <span>SCROLL PARA EXPLORAR</span>
            <ArrowDown size={14} />
          </div>
        </section>

        <section className="about section" id="sobre-mi">
          <div className="section-kicker">
            <span>01</span>
            IDENTIDAD
          </div>
          <div className="about-grid">
            <div className="portrait-wrap">
              <div className="portrait-frame">
                <img
                  src="https://i.pinimg.com/736x/d4/f1/2a/d4f12ae5029f3f4ec359b74a4cd89ea1.jpg"
                  alt="David Martinez pfp"
                />
                <div className="portrait-scan" />
                <span className="portrait-label">SUJETO // 001</span>
              </div>
              <div className="portrait-meta">
                <span>BASE: LATAM</span>
                <span>NV. 24</span>
              </div>
            </div>
            <div className="about-copy">
              <p className="overline">SOBRE MÍ</p>
              <h2>
                NO SOLO ESCRIBO CÓDIGO.
                <span>CONSTRUYO MUNDOS.</span>
              </h2>
              <div className="about-text">
                <p>
                  Soy Leo, desarrollador full stack obsesionado con convertir ideas complejas en productos
                  digitales claros, rápidos y memorables.
                </p>
                <p>
                  Me muevo entre el frontend y el backend con la misma curiosidad. Mi objetivo: crear sistemas
                  que no solo funcionen, sino que tengan carácter.
                </p>
              </div>
              <div className="about-actions">
                <a
                  className="button button-outline"
                  href="https://github.com/MrD3kro"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Github size={19} /> Ver GitHub <ArrowUpRight size={16} />
                </a>
                <div className="availability">
                  <span className="status-dot" />
                  DISPONIBLE PARA PROYECTOS
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="projects section" id="proyectos">
          <div className="section-heading">
            <div>
              <div className="section-kicker">
                <span>02</span>
                ARCHIVO DE TRABAJO
              </div>
              <h2>PROYECTOS <span>SELECCIONADOS</span></h2>
            </div>
            <p>Una selección de productos, sistemas y experimentos construidos para resolver problemas reales.</p>
          </div>
          <div className="projects-grid">
            {projects.map((project) => (
              <article className={`project-card ${project.tone}`} key={project.index}>
                <div className="project-top">
                  <span>{project.index}</span>
                  <div>
                    <span>{project.type}</span>
                    <span>{project.year}</span>
                  </div>
                </div>
                <div className="project-art" aria-hidden="true">
                  <Hexagon />
                  <span>{project.index}</span>
                </div>
                <div className="project-body">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-footer">
                    <div className="tags">
                      {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                    </div>
                    <a href="https://github.com/" target="_blank" rel="noreferrer" aria-label={`Ver ${project.title}`}>
                      <ArrowUpRight />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="skills section" id="habilidades">
          <div className="skills-intro">
            <div className="section-kicker">
              <span>03</span>
              ARSENAL TÉCNICO
            </div>
            <h2>TECNOLOGÍAS QUE <span>DOMINO.</span></h2>
            <p>
              Herramientas que uso para convertir una pantalla vacía en una experiencia digital robusta.
            </p>
            <div className="system-note">
              <span>SYSTEM STATUS</span>
              <strong>ALL SYSTEMS OPERATIONAL</strong>
            </div>
          </div>
          <div className="skills-list">
            {skills.map(({ name, level, icon: Icon }, index) => (
              <div className="skill-row" key={name}>
                <span className="skill-index">0{index + 1}</span>
                <Icon className="skill-icon" />
                <span className="skill-name">{name}</span>
                <div className="skill-meter">
                  <span style={{ width: `${level}%` }} />
                </div>
                <span className="skill-level">{level}%</span>
              </div>
            ))}
          </div>
        </section>

        <section className="contact section">
          <div className="contact-cross" aria-hidden="true">+</div>
          <p>¿TIENES UNA IDEA?</p>
          <h2>
            HAGAMOS ALGO
            <span>QUE IMPORTE.</span>
          </h2>
          <a className="button button-light" href="mailto:hola@alex.dev">
            <Mail size={18} /> Hablemos <ArrowUpRight size={17} />
          </a>
          <div className="contact-id">CONEXIÓN // 04</div>
        </section>
      </main>

      <footer>
        <div className="footer-top">
          <Logo />
          <p>DESARROLLO WEB CON ACTITUD, PRECISIÓN Y PROPÓSITO.</p>
          <div className="footer-links">
            <a href="https://github.com/MrD3kro" target="_blank" rel="noreferrer">GITHUB ↗</a>
            <a href="https://www.linkedin.com/in/gleoneider/" target="_blank" rel="noreferrer">LINKEDIN ↗</a>
            <a href="mailto:gleoneider@gmail.com">EMAIL ↗</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {year} MrD3kro.DEV — TODOS LOS DERECHOS RESERVADOS</span>
          <span>DISEÑADO Y PROGRAMADO EN LA RED</span>
          <a href="#inicio">VOLVER ARRIBA ↑</a>
        </div>
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
