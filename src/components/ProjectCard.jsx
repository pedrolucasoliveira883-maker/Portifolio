import { useState } from 'react'

function ProjectCard({ tipo, titulo, resumo, detalhes, link, textoLink }) {
  // controla se os detalhes estão visíveis ou escondidos
  const [aberto, setAberto] = useState(false)

  return (
    <article className={tipo === 'Experiência' ? 'projeto experiencia' : 'projeto'}>
      <p className="projeto-tipo">{tipo}</p>
      <h3>{titulo}</h3>
      <p>{resumo}</p>

      {aberto && (
        <div className="projeto-detalhes">
          <ul>
            {detalhes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          {link && (
            <a href={link} target="_blank" rel="noreferrer">
              {textoLink}
            </a>
          )}
        </div>
      )}

      <button className="botao-detalhes" onClick={() => setAberto(!aberto)}>
        {aberto ? 'Esconder detalhes' : 'Ver detalhes'}
      </button>
    </article>
  )
}

export default ProjectCard
