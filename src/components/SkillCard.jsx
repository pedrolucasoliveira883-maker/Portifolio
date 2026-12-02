function SkillCard({ nome, status }) {
  return (
    <li className="skill">
      <span className="skill-nome">{nome}</span>
      <span className="skill-status">{status}</span>
    </li>
  )
}

export default SkillCard
