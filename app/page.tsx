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
          Matriz de Conceptualizacion Teorica y Epistemologica
        </p>
      </header>

      {/* ══════ NAV ══════ */}
      <nav className="nav">
        <a href="#proposito">Proposito</a>
        <a href="#perfil">Perfil</a>
        <a href="#matriz-rap">Matriz RAP</a>
        <a href="#matriz-epi">Matriz Epistemologica</a>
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
              <div className="stat-number">{fundamentosEpistemologicos.length}</div>
              <div className="stat-label">Categorias Epistemologicas</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{totalTeorias()}</div>
              <div className="stat-label">Teorias referenciadas</div>
            </div>
          </div>
        </section>

        {/* ══════ PROPOSITO ══════ */}
        <section id="proposito">
          <h2 className="section-title">Proposito Global del Programa</h2>
          <div className="card">
            <p className="proposito-text">{programa.propositoGlobal}</p>
          </div>

          <h3 style={{ fontSize: "1rem", fontWeight: 600, margin: "1.25rem 0 0.75rem" }}>
            Ideales de Formacion
          </h3>
          <div className="ideales-grid">
            {programa.idealFormacion.map((ideal, i) => {
              const icons = ["\u{1F91D}", "\u{1F33F}", "\u2696\uFE0F"];
              const titles = ["Responsabilidad Social", "Conservacion Ambiental", "Etica Profesional"];
              return (
                <div className="ideal-card" key={i}>
                  <div className="icon">{icons[i]}</div>
                  <div className="ideal-title">{titles[i]}</div>
                  <p>{ideal}</p>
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

        {/* ══════════════════════════════════════════════════
            MATRIZ 1: RESULTADOS DE APRENDIZAJE DEL PROGRAMA
        ══════════════════════════════════════════════════ */}
        <section id="matriz-rap">
          <h2 className="section-title">
            Matriz de Resultados de Aprendizaje del Programa (RAP)
          </h2>

          <div className="matrix-wrapper">
            <table className="matrix">
              <thead>
                <tr>
                  <th className="col-num">#</th>
                  <th className="col-ambito">Ambito Cognitivo</th>
                  <th className="col-resultado">Resultado de Aprendizaje</th>
                  <th className="col-asignaturas">Asignaturas Vinculadas</th>
                  <th className="col-perfil">Perfil de Egreso</th>
                </tr>
              </thead>
              <tbody>
                {resultadosAprendizaje.map((rap, i) => {
                  const cls = ambitoClass(rap.ambitoCognitivo);
                  return (
                    <tr key={i}>
                      <td className="col-num">{i + 1}</td>
                      <td className="col-ambito">
                        <span className={`badge ${cls}`}>{rap.ambitoCognitivo}</span>
                      </td>
                      <td className="col-resultado">{rap.resultado}</td>
                      <td className="col-asignaturas">
                        <div className="asig-chips">
                          {rap.asignaturas.map((a) => (
                            <span className="asig-chip" key={a}>{a}</span>
                          ))}
                        </div>
                      </td>
                      <td className="col-perfil">
                        {rap.perfilEgreso ? (
                          <span className="perfil-text">{rap.perfilEgreso}</span>
                        ) : (
                          <span className="perfil-empty">&mdash;</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════
            MATRIZ 2: FUNDAMENTOS EPISTEMOLOGICOS Y TEORICOS
        ══════════════════════════════════════════════════ */}
        <section id="matriz-epi">
          <h2 className="section-title">
            Matriz de Fundamentos Epistemologicos y Teoricos
          </h2>

          <div className="matrix-wrapper">
            <table className="matrix">
              <thead>
                <tr>
                  <th className="col-cat">Categoria</th>
                  <th className="col-teoria">Teoria / Enfoque</th>
                  <th className="col-autor">Autor(es)</th>
                  <th className="col-nucleos">Impacto en Nucleos</th>
                </tr>
              </thead>
              <tbody>
                {fundamentosEpistemologicos.map((cat, ci) =>
                  cat.teorias.length > 0 ? (
                    cat.teorias.map((t, ti) => (
                      <tr key={`${ci}-${ti}`}>
                        {ti === 0 && (
                          <td className="col-cat" rowSpan={cat.teorias.length}>
                            <div className="cat-cell">{cat.categoria}</div>
                            {cat.fundamento && (
                              <div className="cat-fundamento">{cat.fundamento}</div>
                            )}
                          </td>
                        )}
                        <td className="col-teoria">
                          <span className="teoria-text">{t.teoria}</span>
                        </td>
                        <td className="col-autor">
                          <span className="autor-text">{t.autor}</span>
                        </td>
                        <td className="col-nucleos">
                          {t.impactoNucleos ? (
                            <span className="nucleos-text">{t.impactoNucleos}</span>
                          ) : (
                            <span className="nucleos-empty">&mdash;</span>
                          )}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr key={ci} className="cat-empty-row">
                      <td className="col-cat">
                        <div className="cat-cell">{cat.categoria}</div>
                        {cat.fundamento && (
                          <div className="cat-fundamento">{cat.fundamento}</div>
                        )}
                      </td>
                      <td colSpan={3}>
                        Categoria definida — sin teorias detalladas en la fuente.
                      </td>
                    </tr>
                  )
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      {/* ══════ FOOTER ══════ */}
      <footer className="footer">
        <p>
          Matriz de Conceptualizacion Teorica y Epistemologica — {programa.nombre}
        </p>
        <p style={{ marginTop: "0.2rem" }}>{programa.institucion}</p>
      </footer>
    </>
  );
}
