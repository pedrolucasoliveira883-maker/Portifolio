function About({ paragrafos, formacao, objetivos }) {
  return (
    <section id="sobre" className="secao">
      <h2>Sobre mim</h2>

      <div className="sobre-grade">
        <div className="sobre-texto">
          {paragrafos.map((texto, indice) => (
            <p key={indice}>{texto}</p>
          ))}
        </div>

        <aside className="formacao">
          <h3>Formação acadêmica</h3>
          <p className="formacao-instituicao">{formacao.instituicao}</p>
          <p className="formacao-curso">{formacao.curso}</p>
          <p>{formacao.texto}</p>
        </aside>
      </div>

      <h3 className="subtitulo">Meus objetivos</h3>
      <p className="objetivos">{objetivos}</p>
    </section>
  )
}

export default About
