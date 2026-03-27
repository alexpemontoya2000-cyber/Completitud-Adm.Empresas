import {
  programa,
  resultadosAprendizaje,
  fundamentosEpistemologicos,
} from "@/lib/data";

function ambitoClass(ambito: string) {
  return ambito.toLowerCase() as "aplicar" | "crear" | "evaluar" | "analizar";
}

function uniqueAsignaturas() {
  const set = new Set<string>();
  resultadosAprendizaje.forEach((r) => r.asignaturas.forEach((a) => set.add(a)));
  return set.size;
}

function totalTeorias() {
  return fundamentosEpistemologicos.reduce((n, c) => n + c.teorias.length, 0);
}

export default function Home() {
  return (
    <>
      {/* ══════ HERO ══════ */}
      <header className="hero">
        <p className="institucion">{programa.institucion}</p>
        <h1>{programa.nombre}</h1>
        <p className="subtitle">
          Matriz de Conceptualización Teórica y Epistemológica
        </p>
      </header>

      {/* ══════ NAV ══════ */}
      <nav className="nav">
        <a href="#proposito">Propósito</a>
        <a href="#perfil">Perfil</a>
        <a href="#resultados">Resultados</a>
        <a href="#epistemologia">Epistemología</a>
      </nav>

      <main className="container">
        {/* ══════ STATS ══════ */}
        <section>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-number">{resultadosAprendizaje.length}</div>
              <div className="stat-label">Resultados de Aprendizaje</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{uniqueAsignaturas()}</div>
              <div className="stat-label">Asignaturas vinculadas</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">
                {fundamentosEpistemologicos.length}
              </div>
              <div className="stat-label">Categorías Epistemológicas</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{totalTeorias()}</div>
              <div className="stat-label">Teorías referenciadas</div>
            </div>
          </div>
        </section>

        {/* ══════ PROPÓSITO ══════ */}
        <section id="proposito">
          <h2 className="section-title">Propósito Global del Programa</h2>
          <div className="card">
            <p className="proposito-text">{programa.propositoGlobal}</p>
          </div>

          <h3
            style={{
              fontSize: "1.1rem",
              fontWeight: 600,
              marginBottom: "1rem",
              marginTop: "1.5rem",
            }}
          >
            Ideales de Formación
          </h3>
          <div className="ideales-grid">
            {programa.idealFormacion.map((ideal, i) => {
              const icons = [
                "\u{1F91D}",  // handshake
                "\u{1F33F}",  // herb
                "\u2696\uFE0F", // balance scale
              ];
              const titles = [
                "Responsabilidad Social",
                "Conservación Ambiental",
                "Ética Profesional",
              ];
              return (
                <div className="ideal-card" key={i}>
                  <div className="icon">{icons[i]}</div>
                  <strong style={{ fontSize: "0.85rem", color: "#1e40af" }}>
                    {titles[i]}
                  </strong>
                  <p style={{ marginTop: "0.5rem" }}>{ideal}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* ══════ PERFIL ══════ */}
        <section id="perfil">
          <h2 className="section-title">Perfil del Egresado</h2>
          <div className="perfil-box">
            <p>{programa.resumenPerfilEgresado}</p>
          </div>
        </section>

        {/* ══════ RESULTADOS DE APRENDIZAJE ══════ */}
        <section id="resultados">
          <h2 className="section-title">Resultados de Aprendizaje del Programa (RAP)</h2>

          {resultadosAprendizaje.map((rap, i) => {
            const cls = ambitoClass(rap.ambitoCognitivo);
            return (
              <div className={`card rap-card ${cls}`} key={i}>
                <div className="rap-header">
                  <span className="rap-number">RAP {i + 1}</span>
                  <span className={`badge ${cls}`}>{rap.ambitoCognitivo}</span>
                </div>
                <p className="rap-resultado">{rap.resultado}</p>
                {rap.perfilEgreso && (
                  <p className="rap-perfil">{rap.perfilEgreso}</p>
                )}
                <div className="asignaturas-list">
                  {rap.asignaturas.map((a) => (
                    <span className="asignatura-tag" key={a}>
                      {a}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </section>

        {/* ══════ EPISTEMOLOGÍA ══════ */}
        <section id="epistemologia">
          <h2 className="section-title">
            Fundamentos Epistemológicos y Teóricos
          </h2>

          {fundamentosEpistemologicos.map((cat, i) => (
            <div className="epi-categoria card" key={i}>
              <h3 className="epi-categoria-title">{cat.categoria}</h3>
              {cat.fundamento && (
                <p className="epi-fundamento">{cat.fundamento}</p>
              )}

              {cat.teorias.length > 0 ? (
                cat.teorias.map((t, j) => (
                  <div key={j}>
                    <div className="teoria-row">
                      <span className="teoria-nombre">{t.teoria}</span>
                      <span className="teoria-autor">{t.autor}</span>
                    </div>
                    {t.impactoNucleos && (
                      <div className="teoria-nucleos">
                        Núcleos: {t.impactoNucleos}
                      </div>
                    )}
                  </div>
                ))
              ) : (
                <p
                  style={{
                    fontSize: "0.85rem",
                    color: "#94a3b8",
                    fontStyle: "italic",
                  }}
                >
                  Categoría definida — sin teorías detalladas en la fuente.
                </p>
              )}
            </div>
          ))}
        </section>
      </main>

      {/* ══════ FOOTER ══════ */}
      <footer className="footer">
        <p>
          Matriz de Conceptualización Teórica y Epistemológica —{" "}
          {programa.nombre}
        </p>
        <p style={{ marginTop: "0.25rem" }}>{programa.institucion}</p>
      </footer>
    </>
  );
}
