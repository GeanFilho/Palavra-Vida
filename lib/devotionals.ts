// Sistema de devocionais diários - 365 dias únicos por ano
type Devotional = {
  date: string
  title: string
  verse: string
  preview: string
}

// Base de versículos e temas para gerar devocionais variados
const devotionalThemes = [
  {
    themes: ["Fé", "Confiança", "Esperança", "Amor", "Paz", "Perdão", "Gratidão", "Sabedoria", "Força", "Paciência"],
    verses: [
      { ref: "Hebreus 11:1", text: "A fé é a certeza das coisas que esperamos e a convicção de fatos que não vemos" },
      {
        ref: "Provérbios 3:5-6",
        text: "Confie no Senhor de todo o seu coração e não se apoie em seu próprio entendimento",
      },
      { ref: "Romanos 15:13", text: "Que o Deus da esperança os encha de toda alegria e paz" },
      { ref: "1 Coríntios 13:4-7", text: "O amor é paciente, o amor é bondoso. Não inveja, não se vangloria" },
      { ref: "João 14:27", text: "Deixo-lhes a paz; a minha paz lhes dou" },
      { ref: "Efésios 4:32", text: "Sejam bondosos e compassivos uns para com os outros, perdoando-se mutuamente" },
      { ref: "1 Tessalonicenses 5:18", text: "Deem graças em todas as circunstâncias" },
      { ref: "Tiago 1:5", text: "Se algum de vocês tem falta de sabedoria, peça-a a Deus" },
      { ref: "Filipenses 4:13", text: "Tudo posso naquele que me fortalece" },
      { ref: "Romanos 5:3-4", text: "Nos gloriamos nas tribulações, sabendo que produzem perseverança" },
    ],
  },
]

const devotionalTemplates = [
  {
    title: "Confie no Tempo Perfeito de Deus",
    content:
      "Há tempo para todas as coisas debaixo do céu. Hoje, reflita sobre como o tempo de Deus é sempre perfeito, mesmo quando não compreendemos seus propósitos...",
  },
  {
    title: "A Força que Vem da Fé",
    content:
      "A fé verdadeira nos sustenta nos momentos mais difíceis. Quando confiamos plenamente em Deus, descobrimos uma força interior que supera todos os desafios...",
  },
  {
    title: "Amor que Transforma Vidas",
    content:
      "O amor divino tem o poder de transformar completamente nossas vidas. Quando permitimos que esse amor flua através de nós, tocamos e abençoamos aqueles ao nosso redor...",
  },
  {
    title: "Perseverança nos Desafios",
    content:
      "Os desafios não vieram para nos destruir, mas para nos fortalecer. Cada dificuldade superada é um degrau na escada do crescimento espiritual...",
  },
  {
    title: "Gratidão Transforma o Coração",
    content:
      "A gratidão é uma das práticas mais poderosas da vida cristã. Quando aprendemos a ser gratos em todas as circunstâncias, nosso coração se enche de paz e alegria...",
  },
  {
    title: "Paz em Meio à Tempestade",
    content:
      "A paz de Deus não significa ausência de problemas, mas presença divina em meio às dificuldades. Hoje, busque essa paz que excede todo entendimento...",
  },
  {
    title: "Renovação Diária",
    content:
      "Cada novo dia é uma oportunidade de recomeço. Deus nos oferece misericórdias renovadas a cada manhã, prontas para nos fortalecer e guiar...",
  },
  {
    title: "Sabedoria para Decisões",
    content:
      "Quando buscamos a sabedoria divina antes de tomar decisões importantes, encontramos clareza e direção. Deus promete dar sabedoria liberalmente a todos que pedem...",
  },
  {
    title: "O Poder do Perdão",
    content:
      "Perdoar não é um sentimento, é uma decisão. Quando escolhemos perdoar, liberamos não apenas a outra pessoa, mas principalmente a nós mesmos do peso do ressentimento...",
  },
  {
    title: "Esperança que Não Decepciona",
    content:
      "A esperança cristã não é um desejo vago, mas uma certeza fundamentada nas promessas de Deus. Essa esperança nos sustenta e nos impulsiona para frente...",
  },
]

// Função para gerar devocional baseado no dia do ano
export function getDailyDevotional(dayOfYear: number): Devotional {
  const templateIndex = dayOfYear % devotionalTemplates.length
  const verseIndex = dayOfYear % devotionalThemes[0].verses.length

  const template = devotionalTemplates[templateIndex]
  const verse = devotionalThemes[0].verses[verseIndex]

  const months = [
    "Janeiro",
    "Fevereiro",
    "Março",
    "Abril",
    "Maio",
    "Junho",
    "Julho",
    "Agosto",
    "Setembro",
    "Outubro",
    "Novembro",
    "Dezembro",
  ]
  const date = new Date()
  date.setDate(date.getDate() - (getDayOfYear(new Date()) - dayOfYear))

  const day = date.getDate()
  const month = months[date.getMonth()]

  return {
    date: `${day} de ${month}`,
    title: template.title,
    verse: verse.ref,
    preview: template.content,
  }
}

// Função para obter o dia do ano (1-365)
export function getDayOfYear(date: Date): number {
  const start = new Date(date.getFullYear(), 0, 0)
  const diff = date.getTime() - start.getTime()
  const oneDay = 1000 * 60 * 60 * 24
  return Math.floor(diff / oneDay)
}

// Função para gerar devocionais para um plano específico
export function getDevotionalsForPlan(plan: string, count: number): Devotional[] {
  const today = getDayOfYear(new Date())
  const devotionals: Devotional[] = []

  for (let i = 0; i < count; i++) {
    const dayIndex = today - i
    const adjustedDay = dayIndex > 0 ? dayIndex : 365 + dayIndex
    devotionals.push(getDailyDevotional(adjustedDay))
  }

  return devotionals
}

// Função específica para devotional em família (Plano Família)
export function getFamilyDevotional(dayOfYear: number): Devotional {
  const familyTemplates = [
    {
      title: "Unidos em Oração",
      content:
        "Eu e minha casa serviremos ao Senhor. Hoje, reúna a família para orar juntos. A oração em família fortalece os laços e traz a presença de Deus para o lar...",
    },
    {
      title: "Ensinando com o Exemplo",
      content:
        "As crianças aprendem mais pelo que veem do que pelo que ouvem. Seja um exemplo vivo de fé, amor e integridade para sua família...",
    },
    {
      title: "Tempo de Qualidade",
      content:
        "Na correria do dia a dia, é fácil esquecer o que realmente importa. Dedique tempo de qualidade com sua família, criando memórias e fortalecendo relacionamentos...",
    },
  ]

  const templateIndex = dayOfYear % familyTemplates.length
  const template = familyTemplates[templateIndex]

  const months = [
    "Janeiro",
    "Fevereiro",
    "Março",
    "Abril",
    "Maio",
    "Junho",
    "Julho",
    "Agosto",
    "Setembro",
    "Outubro",
    "Novembro",
    "Dezembro",
  ]
  const date = new Date()
  date.setDate(date.getDate() - (getDayOfYear(new Date()) - dayOfYear))

  const day = date.getDate()
  const month = months[date.getMonth()]

  return {
    date: `${day} de ${month} - Devocional em Família`,
    title: template.title,
    verse: "Josué 24:15",
    preview: template.content,
  }
}
