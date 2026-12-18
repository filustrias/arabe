import { createHash } from 'node:crypto'
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { join, relative } from 'node:path'

// Depois do build, escreve docs/sw.js com a lista de todos os arquivos do site.
// O celular guarda essa lista inteira na primeira visita, e o site passa a abrir sem internet.
// Cada build gera uma versão nova; o service worker troca a cópia guardada sozinho.
const fora = /^(sw\.js|\.nojekyll|404\.html)$/

function arquivos(pasta: string, raiz = pasta): string[] {
  return readdirSync(pasta).flatMap((nome) => {
    const caminho = join(pasta, nome)
    if (statSync(caminho).isDirectory()) return arquivos(caminho, raiz)
    const rel = relative(raiz, caminho).replace(/\\/g, '/')
    return fora.test(rel) ? [] : [rel]
  })
}

export function escreverServiceWorker(outDir: string) {
  const lista = arquivos(outDir).sort()
  const hash = createHash('sha1')
  for (const f of lista) hash.update(f).update(readFileSync(join(outDir, f)))
  const versao = hash.digest('hex').slice(0, 12)
  const molde = readFileSync(new URL('./sw-molde.js', import.meta.url), 'utf8')
  writeFileSync(join(outDir, 'sw.js'), molde.replace('__VERSAO__', versao).replace('__ARQUIVOS__', JSON.stringify(['./', ...lista])))
  return { versao, total: lista.length }
}
