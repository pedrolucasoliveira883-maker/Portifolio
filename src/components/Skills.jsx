import { useState } from 'react'
import SkillCard from './SkillCard'

function Skills({ grupos }) {
  // guarda qual aba está aberta (0, 1 ou 2)
  const [abaAtiva, setAbaAtiva] = useState(0)

  return (
    <section id="habilidades" className="secao">
      <h2>Habilidades e ferramentas</h2>

      <div className="abas">
        {grupos.map((grupo, indice) => (
          <button
            key={grupo.categoria}
            className={indice === abaAtiva ? 'aba ativa' : 'aba'}
            aria-pressed={indice === abaAtiva}
            onClick={() => setAbaAtiva(indice)}
          >
            {grupo.categoria}
          </button>
        ))}
      </div>

      <ul className="lista-skills">
        {grupos[abaAtiva].itens.map((item) => (
          <SkillCard key={item.nome} nome={item.nome} status={item.status} />
        ))}
      </ul>
    </section>
  )
}

export default Skills
