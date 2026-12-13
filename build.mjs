// O terminal do VS Code pode abrir em «c:\» minúsculo, e o VitePress, que compara
// caminhos com «C:\», deixa de achar as páginas. Aqui o caminho vai sempre na forma real.
import { realpathSync } from 'node:fs'
import { build } from 'vitepress'

process.chdir(realpathSync.native('.'))
await build(realpathSync.native('site'))
