import Header from './components/Header'
import Skills from './components/Skills'
import About from './components/About'
import Projects from './components/Projects'
import Contact from './components/Contact'
import foto from './assets/foto.png'
import { perfil, habilidades, sobre, projetos, contatos } from './data'

function App() {
  return (
    <>
      <Header
        nome={perfil.nome}
        cargo={perfil.cargo}
        descricao={perfil.descricao}
        foto={foto}
      />
      <main>
        <Skills grupos={habilidades} />
        <About
          paragrafos={sobre.paragrafos}
          formacao={sobre.formacao}
          objetivos={sobre.objetivos}
        />
        <Projects lista={projetos} />
        <Contact links={contatos} />
      </main>
      <footer className="rodape">
        <p>{perfil.nome} · Feito com React e Vite</p>
      </footer>
    </>
  )
}

export default App
