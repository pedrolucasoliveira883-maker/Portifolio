function Contact({ links }) {
  return (
    <section id="contato" className="secao">
      <h2>Vamos nos conectar?</h2>

      <ul className="contatos">
        {links.map((contato) => (
          <li key={contato.nome}>
            <a href={contato.url} target="_blank" rel="noreferrer">
              {contato.nome}
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Contact
