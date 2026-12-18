import { defineConfig } from 'vitepress'
import { tabelas } from './theme/tabelas-markdown'
import { aulas, licoes, resumos, verbos, type Pagina } from './theme/paginas'
import motor from './theme/verbos.js'
import { escreverServiceWorker } from './sw'

const item = (x: Pagina) => ({ text: x.titulo, link: `/${x.arquivo}` })

// A busca não vê os verbos (são um componente): aqui cada um vira uma seção, que leva direto a ele.
const verbosParaBusca = motor.verbos
  .map((x: any) => `\n\n## ${x.pt} · ${x.fr} {#${x.fr}}\n\n${x.ar} ${x.fr}. ${x.nota}\n\n${x.ex.map((e: string[]) => e.join(' ')).join('\n\n')}`)
  .join('')

export default defineConfig({
  lang: 'pt-BR',
  title: 'Árabe egípcio',
  description: 'Notas de estudo do árabe falado no Egito: frases, vocabulário, gramática, Pimsleur e aulas.',
  base: '/arabe/',
  outDir: '../docs', // o GitHub Pages publica a pasta docs/ do main
  cleanUrls: false,
  srcExclude: ['_*.md'],

  // Começa no modo claro; a escolha de cada um fica guardada só para este site.
  appearance: { initialValue: 'light', storageKey: 'arabe-aparencia' },
  // O script que o VitePress põe no topo da página usa uma chave fixa, comum aos outros sites do mesmo endereço.
  transformHtml: (html) => html.replace('vitepress-theme-appearance', 'arabe-aparencia'),

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/arabe/icone.svg' }],
    // App no celular (PWA): nome, ícone e cor da barra.
    ['link', { rel: 'manifest', href: '/arabe/manifest.webmanifest' }],
    ['link', { rel: 'apple-touch-icon', href: '/arabe/apple-touch-icon.png' }],
    ['meta', { name: 'theme-color', content: '#111111' }],
    ['meta', { name: 'apple-mobile-web-app-title', content: 'Árabe' }],
    // Aplica as fontes e o tamanho salvos antes de a página aparecer, para não piscar.
    ['script', {}, `try{var d=document.documentElement;['fonte','arabe','tamanho'].forEach(function(c){var v=localStorage.getItem('leitura-'+c);if(v)d.dataset[c]=v})}catch(e){}`]
  ],

  buildEnd(site) {
    const { versao, total } = escreverServiceWorker(site.outDir)
    console.log(`sw.js: versão ${versao}, ${total} arquivos para usar sem internet`)
  },

  markdown: { config: (md) => void md.use(tabelas) },

  vite: { build: { chunkSizeWarningLimit: 1500 } },

  themeConfig: {
    logo: '/icone.svg',
    nav: [
      { text: 'Resumos', link: '/resumos', activeMatch: `^/(resumos|${resumos.flatMap((g) => g.paginas.map((x) => x.arquivo)).join('|')})\\b` },
      { text: 'Verbos', link: `/${verbos.arquivo}`, activeMatch: '^/Everyday_Verbs' },
      { text: 'Pimsleur', link: '/pimsleur', activeMatch: '^/pimsleur' },
      { text: 'Aulas do 3mmar', link: '/aulas', activeMatch: '^/aula' }
    ],

    sidebar: {
      '/pimsleur': [
        { text: 'Pimsleur', link: '/pimsleur', items: licoes.map((x, i) => ({ text: `<b>${String(i + 1).padStart(2, '0')}</b>${x.titulo}`, link: `/${x.arquivo}` })) }
      ],
      '/aula': [{ text: 'Aulas do 3mmar', link: '/aulas', items: aulas.map(item) }],
      '/': [
        ...resumos.map((g) => ({ text: g.nome, items: g.paginas.map(item) })),
        { text: 'Verbos', items: [item(verbos)] }
      ]
    },

    socialLinks: [{ icon: 'github', link: 'https://github.com/filustrias/arabe', ariaLabel: 'Código no GitHub' }],
    editLink: { pattern: 'https://github.com/filustrias/arabe/edit/main/site/:path', text: 'Editar esta página no GitHub' },

    search: {
      provider: 'local',
      options: {
        _render(src, env, md) {
          // Os comandos são iguais nas 30 lições: só a primeira entra na busca.
          if (/pimsleur_lesson_(?!01)/.test(env.relativePath)) src = src.replace(/::: details Comandos[\s\S]*?\n:::/, '')
          if (env.relativePath === 'Everyday_Verbs.md') src += verbosParaBusca
          return md.render(src, env)
        },
        miniSearch: {
          options: {
            // Sem acentos, sem vogais curtas do árabe e com as formas do alef juntas.
            processTerm: (t: string) =>
              t
                .toLowerCase()
                .normalize('NFD')
                .replace(/[̀-ًͯ-ٕـ]/g, '')
                .replace(/[أإآ]/g, 'ا')
                .replace(/ى/g, 'ي')
          }
        },
        translations: {
          button: { buttonText: 'Buscar', buttonAriaLabel: 'Buscar no site' },
          modal: {
            displayDetails: 'Mostrar detalhes',
            resetButtonTitle: 'Limpar a busca',
            backButtonTitle: 'Fechar a busca',
            noResultsText: 'Nada encontrado para',
            footer: { selectText: 'abrir', navigateText: 'mover', closeText: 'fechar' }
          }
        }
      }
    },

    outline: { level: [2, 3], label: 'Nesta página' },
    docFooter: { prev: 'Anterior', next: 'Próxima' },
    sidebarMenuLabel: 'Páginas',
    returnToTopLabel: 'Voltar ao topo',
    darkModeSwitchLabel: 'Aparência',
    lightModeSwitchTitle: 'Mudar para o modo claro',
    darkModeSwitchTitle: 'Mudar para o modo escuro',
    skipToContentLabel: 'Ir para o conteúdo',
    notFound: {
      title: 'Página não encontrada',
      quote: 'الصفحة دي مش موجودة. Esta página não existe.',
      linkLabel: 'Ir para a página inicial',
      linkText: 'Voltar ao início'
    }
  }
})
