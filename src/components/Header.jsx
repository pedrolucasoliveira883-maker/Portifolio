function Header({ nome, cargo, descricao, foto }) {
  return (
    <header className="topo">
      <nav className="menu">
        <a href="#habilidades">Habilidades</a>
        <a href="#sobre">Sobre mim</a>
        <a href="#projetos">Projetos</a>
        <a href="#contato">Contato</a>
      </nav>

      <div className="apresentacao">
        <div className="apresentacao-texto">
          <p className="boas-vindas">Olá! Seja bem-vindo ao meu portfólio.</p>
          <h1>{nome}</h1>
          <p className="cargo">{cargo}</p>
          <p className="descricao">{descricao}</p>
          <a className="botao" href="#projetos">Ver projetos</a>
        </div>

        <div className="moldura">
          <img src={foto} alt={`Foto de ${nome}`} />
        </div>
      </div>
    </header>
  )
}

export default Header
