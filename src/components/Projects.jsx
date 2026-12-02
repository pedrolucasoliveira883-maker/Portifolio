import ProjectCard from './ProjectCard'

function Projects({ lista }) {
  return (
    <section id="projetos" className="secao">
      <h2>Projetos e experiências</h2>

      <div className="projetos-grade">
        {lista.map((projeto) => (
          <ProjectCard
            key={projeto.id}
            tipo={projeto.tipo}
            titulo={projeto.titulo}
            resumo={projeto.resumo}
            detalhes={projeto.detalhes}
            link={projeto.link}
            textoLink={projeto.textoLink}
          />
        ))}
      </div>
    </section>
  )
}

export default Projects
