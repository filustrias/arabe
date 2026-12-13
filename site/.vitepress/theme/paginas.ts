// A lista de páginas do site. O menu, as páginas de índice, a página inicial e os
// cabeçalhos são montados daqui: para incluir uma página, cria o .md e acrescenta uma linha.

export interface Pagina {
  arquivo: string // nome do .md, sem extensão
  titulo: string
  arabe: string // palavra grande do cabeçalho e do cartão
  resumo: string
}

export interface Grupo {
  nome: string
  paginas: Pagina[]
}

const p = (arquivo: string, titulo: string, arabe: string, resumo: string): Pagina => ({ arquivo, titulo, arabe, resumo })

export const resumos: Grupo[] = [
  {
    nome: 'Começar',
    paginas: [
      p('intro', 'O alfabeto', 'أ ب ت', 'As 28 letras, as vogais e os números do franco'),
      p('polidez', 'Polidez e frases da aula', 'من فضلك', 'Pedir, agradecer e dizer que não entendeste'),
      p('Introductions', 'Apresentar-se', 'اسمك إيه؟', 'Nome, origem, idade, trabalho e estudo')
    ]
  },
  {
    nome: 'Falar de pessoas e coisas',
    paginas: [
      p('Family', 'Família', 'العيلة', 'Quem é de quem, e frases com ter'),
      p('This_and_That', 'Isto e aquilo', 'ده ودي', 'O que é, como se chama, quanto custa'),
      p('Colors', 'Cores e tamanhos', 'ألوان', 'Descrever as coisas, com a concordância'),
      p('Comparatives', 'Comparar e medir', 'أكبر', 'Maior, mais bonito, menos; altura e idade')
    ]
  },
  {
    nome: 'O dia a dia',
    paginas: [
      p('Work', 'Trabalho', 'الشغل', 'O que fazes e onde trabalhas'),
      p('Daily_Routine', 'Rotina diária', 'كل يوم', 'O teu dia, do acordar ao dormir'),
      p('Studying_and_Learning', 'Estudar e aprender', 'بذاكر', 'Três verbos para «estudar»'),
      p('Liking_Wanting_Disliking', 'Gostar e querer', 'بحب', 'Gostos, vontades, comidas e bebidas')
    ]
  },
  {
    nome: 'Tempo e números',
    paginas: [
      p('horas_e_tempo', 'Horas e tempo', 'الساعة كام؟', 'Que horas são; ontem, hoje e amanhã'),
      p('Numbers_Plurals_and_the_Calendar', 'Números, plurais e calendário', '١ ٢ ٣', 'Contar, preços, dias e meses')
    ]
  },
  {
    nome: 'Sair e se orientar',
    paginas: [
      p('Verbs_of_Movement_1', 'Ir, vir e voltar', 'رايح جاي', 'Aonde vais e de onde vens'),
      p('Verbs_of_Movement_2', 'Lugares e direções', 'يمين وشمال', 'A rua, a praça, direita e esquerda')
    ]
  },
  {
    nome: 'Conversar',
    paginas: [
      p('Speaking_and_Understanding', 'Falar e entender', 'بتكلم', 'Falar línguas e entender'),
      p('Knowing_and_Being_Acquainted', 'Saber e conhecer', 'عارف', 'Um verbo só para os dois'),
      p('Saying_Telling_and_Hearing', 'Dizer, contar e ouvir', 'قال', 'Passar adiante o que alguém disse')
    ]
  },
  {
    nome: 'Gramática',
    paginas: [
      p('Pronouns_and_the_Nominal_Sentence', 'Pronomes, artigo e posse', 'أنا وإنت', 'As peças pequenas da frase'),
      p('The_Present_Tense', 'Presente, passado e negação', 'بكتب', 'A lógica dos verbos'),
      p('O_Futuro', 'O futuro', 'بكرة', 'Planos, com h- na frente do verbo')
    ]
  }
]

export const verbos = p('Everyday_Verbs', '170 verbos', 'أفعال', 'Raiz, conjugação, particípio e frases')

// Temas das lições do Pimsleur, na ordem. A lição N fica em pimsleur_lesson_NN.md.
const temas = [
  'Com licença, falas inglês?',
  'Ela pergunta, ele responde',
  'Bom dia, como estás?',
  'Nacionalidade e elogios',
  'Onde fica a rua?',
  'Comer e beber: onde e quando',
  'Quando queres comer?',
  'Pedir bebida no restaurante',
  'Onde vamos comer?',
  'A que horas?',
  'Marcar dia e hora',
  'Um telefonema para jantar',
  'Recusar um convite',
  'Comprar um jornal',
  'O que vais fazer hoje?',
  'Convite para a noite',
  'Quanto dinheiro tens?',
  'Comprar um livro',
  'Um casal no restaurante',
  'Visita à casa dos Ramzi',
  'Apresentar-se a um desconhecido',
  'Filhos, família e carro',
  'A família e a estrada',
  'O caminho para o Cairo',
  'Lojas abertas e fechadas',
  'Por quê? Porque já é tarde',
  'Viagem a Alexandria',
  'Não me sinto bem',
  'O que compraste ontem?',
  'Há quanto tempo?'
]

const indicos = (n: string) => n.replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)])

export const licoes: Pagina[] = temas.map((tema, i) => {
  const n = String(i + 1).padStart(2, '0')
  return p(`pimsleur_lesson_${n}`, tema, indicos(String(i + 1)), '')
})

export const aulas: Pagina[] = [
  p('aula_20261104', '4 de novembro de 2026', '٤', 'Apresentar alguém, profissões, ده e دي, com exercícios'),
  p('aula_3mmar_2026-11-06', '6 de novembro de 2026', '٦', 'O koshari, a semana, querer, saber e compreender, ter e posse'),
  p('aula_3mmar_2026-11-18', '18 de novembro de 2026', '١٨', 'No restaurante, comida e preços, «vamos…», nunca, ter e posse'),
  p('aula_3mmar_2026-12-10', '10 de dezembro de 2026', '١٠', 'A família, contar pães, estar doente e se recuperar, «eu tinha dormido»')
]

export type Secao = 'resumos' | 'verbos' | 'pimsleur' | 'aulas'

export const secoes: Record<Secao, { nome: string; indice: string; arabe: string }> = {
  resumos: { nome: 'Resumos de estudos meus', indice: 'resumos', arabe: 'مصري' },
  verbos: { nome: '170 verbos', indice: 'Everyday_Verbs', arabe: 'أفعال' },
  pimsleur: { nome: 'Pimsleur', indice: 'pimsleur', arabe: 'اسمع وعيد' },
  aulas: { nome: 'Aulas do 3mmar', indice: 'aulas', arabe: 'الدرس' }
}

export function localizar(relativo: string) {
  const arquivo = relativo.replace(/\.(md|html)$/, '')
  const l = licoes.findIndex((x) => x.arquivo === arquivo)
  if (l >= 0) return { secao: 'pimsleur' as Secao, grupo: `Lição ${l + 1} de ${licoes.length}`, pagina: licoes[l], licao: l + 1 }
  const a = aulas.find((x) => x.arquivo === arquivo)
  if (a) return { secao: 'aulas' as Secao, grupo: '', pagina: a, licao: 0 }
  if (arquivo === verbos.arquivo) return { secao: 'verbos' as Secao, grupo: '', pagina: verbos, licao: 0 }
  for (const g of resumos) {
    const r = g.paginas.find((x) => x.arquivo === arquivo)
    if (r) return { secao: 'resumos' as Secao, grupo: g.nome, pagina: r, licao: 0 }
  }
  return null
}

// Nas lições e nas aulas o franco começa coberto; nos resumos, à vista.
export const francoComecaCoberto = (relativo: string) => /^(pimsleur_lesson_|aula_)/.test(relativo)
