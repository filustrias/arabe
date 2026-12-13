import { computed, shallowReactive, type Ref } from 'vue'

export type Tipo = 'franco' | 'pt'

// Os trechos cobertos da página aberta, para os botões «Mostrar / Ocultar todo».
function grupo() {
  const trechos = shallowReactive(new Set<Ref<boolean>>())
  return {
    registrar: (v: Ref<boolean>) => void trechos.add(v),
    remover: (v: Ref<boolean>) => void trechos.delete(v),
    total: computed(() => trechos.size),
    todosVisiveis: computed(() => [...trechos].every((v) => v.value)),
    mostrarTodos: (visivel: boolean) => trechos.forEach((v) => (v.value = visivel))
  }
}

export const cobertos: Record<Tipo, ReturnType<typeof grupo>> = { franco: grupo(), pt: grupo() }
