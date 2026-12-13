# Árabe egípcio

Notas de estudo, publicadas em https://filustrias.github.io/arabe/. O site é feito com VitePress.

## Comandos

- `npm install`: só na primeira vez em cada computador.
- `npm run dev`: abre o site no computador e atualiza enquanto se edita.
- `npm run build`: gera o site em `docs/`, a pasta que o GitHub Pages publica. Fazer antes de cada commit.

## Onde fica cada coisa

- `site/*.md`: as páginas. O nome do arquivo é o endereço da página.
- `site/.vitepress/theme/paginas.ts`: a lista de páginas. O menu, os índices, a página inicial e os cabeçalhos saem daqui.
- `site/.vitepress/theme/verbos.js`: os 170 verbos e o motor que os conjuga.
- `site/.vitepress/theme/audios.ts`: os áudios do Pimsleur no Google Drive.
- `site/.vitepress/theme/estilo.css`: as cores e o visual.
- `site/_comandos_pimsleur.md`: os comandos do narrador, incluídos nas 30 lições.
- `material/`: textos de apoio e imagens que não estão no site.

## Página nova

1. Criar o `.md` em `site/`, com um único título `#`.
2. Acrescentar uma linha em `paginas.ts`.

Nas tabelas, a coluna chamada «Franco» pode ser coberta; nas lições e nas aulas começa coberta. Uma tabela com as colunas `Quem | Árabe | Franco | Português` aparece como conversa, em balões. As respostas de exercícios vão entre `::: details Ver respostas` e `:::`.
