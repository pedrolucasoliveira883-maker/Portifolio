// Todos os textos do portfólio ficam aqui.
// Os componentes só recebem esses dados por props.

export const perfil = {
  nome: 'Pedro Lucas Oliveira',
  cargo: 'Estudante de Sistemas de Informação | Tecnologia | Produção Audiovisual',
  descricao:
    'Sou estudante de Sistemas de Informação na UNILAGO e estagiário na Riosoft. Tenho interesse em tecnologia, desenvolvimento de software, produção audiovisual e criação de conteúdo digital. Gosto de explorar ferramentas, aprender coisas novas e transformar ideias em projetos.',
}

export const habilidades = [
  {
    categoria: 'Programação',
    itens: [
      { nome: 'HTML e CSS', status: 'Em aprendizado' },
      { nome: 'JavaScript', status: 'Em aprendizado' },
      { nome: 'Python', status: 'Em aprendizado' },
      { nome: 'React', status: 'Em aprendizado' },
      { nome: 'SQL e MySQL', status: 'Em aprendizado' },
    ],
  },
  {
    categoria: 'Ferramentas',
    itens: [
      { nome: 'Visual Studio Code', status: 'Uso' },
      { nome: 'Git e GitHub', status: 'Uso' },
      { nome: 'React e Vite', status: 'Em aprendizado' },
      { nome: 'CapCut', status: 'Edição de vídeos' },
      { nome: 'HeyGen', status: 'Vídeos com IA' },
    ],
  },
  {
    categoria: 'Outras competências',
    itens: [
      { nome: 'Edição e produção audiovisual', status: 'Prática' },
      { nome: 'Criação de conteúdos digitais', status: 'Prática' },
      { nome: 'Administração de plataformas web', status: 'Prática' },
      { nome: 'Produção de treinamentos corporativos', status: 'Prática' },
      { nome: 'Organização de conteúdos educacionais', status: 'Prática' },
    ],
  },
]

export const sobre = {
  paragrafos: [
    'Atualmente curso Sistemas de Informação na UNILAGO e trabalho como estagiário na Riosoft, onde atuo com produção de conteúdos digitais e administração de plataformas internas da empresa.',
    'Minha experiência envolve a edição de treinamentos sobre o sistema da empresa, para clientes e novos colaboradores, além da administração do site da Universidade Corporativa.',
    'Também tenho interesse em produzir conteúdo para a internet, principalmente sobre games e futebol, usando criatividade e ferramentas de edição.',
  ],
  formacao: {
    instituicao: 'UNILAGO — União das Faculdades dos Grandes Lagos',
    curso: 'Sistemas de Informação',
    texto:
      'Graduação em andamento, com estudos em programação, banco de dados, engenharia de software e desenvolvimento de sistemas.',
  },
  objetivos:
    'Quero continuar evoluindo na área de tecnologia, aprimorando meus conhecimentos em programação e desenvolvimento de sistemas, e seguir explorando a produção audiovisual para unir criatividade e tecnologia em projetos cada vez melhores.',
}

export const projetos = [
  {
    id: 1,
    tipo: 'Experiência',
    titulo: 'Estágio na Riosoft',
    resumo: 'Produção de conteúdos audiovisuais e administração de plataformas digitais da empresa.',
    detalhes: [
      'Edição de treinamentos sobre o sistema da empresa, para clientes e novos colaboradores.',
      'Uso de CapCut e HeyGen na produção audiovisual.',
      'Administração e atualização do site da Universidade Corporativa.',
      'Organização e publicação de conteúdos digitais.',
      'Apoio na produção de materiais de capacitação e treinamento.',
    ],
  },
  {
    id: 2,
    tipo: 'Projeto',
    titulo: 'Vídeos com IA no HeyGen',
    resumo: 'Criação de vídeos usando a inteligência artificial HeyGen.',
    detalhes: [
      'Produção de vídeos com avatares gerados por IA.',
      'Aplicação em treinamentos e conteúdos digitais.',
      'Combinação com a edição feita no CapCut.',
    ],
  },
  {
    id: 3,
    tipo: 'Projeto',
    titulo: 'GoalZone711',
    resumo: 'Canal no TikTok com conteúdo sobre futebol.',
    detalhes: [
      'Foco em criatividade, edição e comunicação digital.',
      'Vídeos editados por mim.',
    ],
    link: 'https://www.tiktok.com/@goalzone711',
    textoLink: 'Ver o canal no TikTok',
  },
  {
    id: 4,
    tipo: 'Projeto',
    titulo: 'Este portfólio',
    resumo: 'Página feita com React e Vite para a disciplina de desenvolvimento web.',
    detalhes: [
      'Componentes reutilizáveis com props.',
      'useState nas abas de habilidades e nos detalhes dos projetos.',
      'Estilização própria em CSS.',
    ],
    link: 'https://github.com/pedrolucasoliveira883-maker',
    textoLink: 'Ver meu GitHub',
  },
]

export const contatos = [
  { nome: 'GitHub', url: 'https://github.com/pedrolucasoliveira883-maker' },
  { nome: 'LinkedIn', url: 'https://www.linkedin.com/in/pedro-lucas-oliveira-silva-77736a381/' },
  { nome: 'TikTok', url: 'https://www.tiktok.com/@goalzone711' },
  { nome: 'E-mail', url: 'mailto:pedrolucasoliveira883@gmail.com' },
]
