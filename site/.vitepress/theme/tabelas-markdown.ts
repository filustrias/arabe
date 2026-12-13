import type MarkdownIt from 'markdown-it'

// Três coisas, sem mudar nada no Markdown das páginas:
// 1. O título (h1) vai para dentro de <Cabecalho>, seguido da <BarraPagina>.
// 2. Tabelas «Quem | Árabe | Franco | Português» viram uma conversa em balões.
// 3. Nas outras tabelas, as colunas de franco e de português ficam em <Coberto>.
const tipoDaColuna = (titulo: string) => {
  const t = titulo.trim().toLowerCase()
  return t.includes('franco') ? 'franco' : t === 'português' ? 'pt' : ''
}
const ehDialogo = (titulos: string[]) => titulos.join('|').toLowerCase() === 'quem|árabe|franco|português'

export function tabelas(md: MarkdownIt) {
  md.core.ruler.push('tabelas-do-site', (state) => {
    const html = (conteudo: string) => {
      const t = new state.Token('html_block', '', 0)
      t.content = conteudo + '\n'
      return t
    }
    const saida: typeof state.tokens = []
    const tokens = state.tokens
    let temCobertos = false
    let fimDoTitulo = -1

    for (let i = 0; i < tokens.length; i++) {
      const tok = tokens[i]

      if (tok.type === 'heading_open' && tok.tag === 'h1' && fimDoTitulo < 0) {
        saida.push(html('<Cabecalho>'), tok, tokens[i + 1], tokens[i + 2], html('</Cabecalho>'))
        fimDoTitulo = saida.length
        i += 2
        continue
      }

      if (tok.type !== 'table_open') {
        saida.push(tok)
        continue
      }

      let fim = i
      while (tokens[fim].type !== 'table_close') fim++
      const tabela = tokens.slice(i, fim + 1)
      const titulos = tabela.filter((_, k) => tabela[k - 1]?.type === 'th_open').map((t) => t.content)
      i = fim

      if (ehDialogo(titulos)) {
        temCobertos = true
        const celulas = tabela.filter((_, k) => tabela[k - 1]?.type === 'td_open')
        const pessoas: string[] = []
        saida.push(html('<div class="dialogo">'))
        for (let c = 0; c < celulas.length; c += 4) {
          const [quem, ar, fr, pt] = celulas.slice(c, c + 4)
          const nome = quem.content.trim()
          if (nome && !pessoas.includes(nome)) pessoas.push(nome)
          const lado = Math.max(0, nome ? pessoas.indexOf(nome) : pessoas.length - 1) % 3
          saida.push(html(`<div class="fala fala-${lado}"><div class="fala-quem">`), quem, html('</div><div class="fala-balao"><div class="fala-ar">'), ar)
          saida.push(html('</div><div class="fala-fr"><Coberto tipo="franco">'), fr)
          saida.push(html('</Coberto></div><div class="fala-pt"><Coberto tipo="pt">'), pt, html('</Coberto></div></div></div>'))
        }
        saida.push(html('</div>'))
        continue
      }

      let coluna = -1
      tabela.forEach((t, k) => {
        if (t.type === 'tr_open') coluna = -1
        if (t.type === 'td_open' || t.type === 'th_open') coluna++
        if (t.type !== 'td_open') return
        const tipo = tipoDaColuna(titulos[coluna] ?? '')
        const conteudo = tabela[k + 1]
        if (!tipo || !conteudo?.children?.length) return
        temCobertos = true
        const abre = new state.Token('html_inline', '', 0)
        abre.content = `<Coberto tipo="${tipo}">`
        const fecha = new state.Token('html_inline', '', 0)
        fecha.content = '</Coberto>'
        conteudo.children = [abre, ...conteudo.children, fecha]
      })
      saida.push(html('<div class="tabela">'), ...tabela, html('</div>'))
    }

    if (temCobertos && fimDoTitulo >= 0) saida.splice(fimDoTitulo, 0, html('<BarraPagina />'))
    state.tokens = saida
  })
}
