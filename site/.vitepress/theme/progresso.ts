import { ref } from 'vue'

// Lições estudadas e última página aberta, guardadas neste navegador.
export const estudadas = ref<number[]>([])
export const ultima = ref('')

function ler<T>(chave: string, vazio: T): T {
  try {
    return JSON.parse(localStorage.getItem(chave) ?? '') as T
  } catch {
    return vazio
  }
}
function gravar(chave: string, valor: unknown) {
  try {
    localStorage.setItem(chave, JSON.stringify(valor))
  } catch {}
}

export function carregar() {
  const e = ler<unknown>('arabe-estudadas', [])
  estudadas.value = Array.isArray(e) ? e.filter((n) => typeof n === 'number') : []
  const u = ler<unknown>('arabe-ultima', '')
  ultima.value = typeof u === 'string' ? u : ''
}
export function alternarEstudada(n: number) {
  estudadas.value = estudadas.value.includes(n) ? estudadas.value.filter((x) => x !== n) : [...estudadas.value, n]
  gravar('arabe-estudadas', estudadas.value)
}
export function visitar(arquivo: string) {
  ultima.value = arquivo
  gravar('arabe-ultima', arquivo)
}
