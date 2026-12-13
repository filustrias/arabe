<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useData, withBase } from 'vitepress'
import { localizar, secoes } from './paginas'
import { alternarEstudada, carregar, estudadas, visitar } from './progresso'

// Documento das aulas do Ammar no Google Docs, mostrado no topo de cada aula.
const documento = 'https://docs.google.com/document/d/1dssv83SUsAuzCU6n_kDl9bKE6pVBXb8wqFQoBFlFd84/edit?tab=t.0'

const { page } = useData()
const onde = computed(() => localizar(page.value.relativePath))
// As páginas de índice (Resumos, Pimsleur, Aulas) levam a cor e a palavra da sua seção.
const indice = computed(() => (onde.value ? null : Object.entries(secoes).find(([, s]) => `${s.indice}.md` === page.value.relativePath)))
const secao = computed(() => onde.value?.secao ?? indice.value?.[0])
const arabe = computed(() => onde.value?.pagina.arabe ?? indice.value?.[1].arabe)
const feita = computed(() => !!onde.value && estudadas.value.includes(onde.value.licao))

onMounted(() => {
  carregar()
  if (onde.value) visitar(onde.value.pagina.arquivo)
})
</script>

<template>
  <header class="cabecalho" :class="[secao && `secao-${secao}`, { numeral: onde?.licao }]">
    <div class="cabecalho-texto">
      <p v-if="onde && onde.secao !== 'verbos'" class="cabecalho-onde">
        <a :href="withBase(`/${secoes[onde.secao].indice}.html`)">{{ secoes[onde.secao].nome }}</a>
        <span v-if="onde.grupo"> · {{ onde.grupo }}</span>
      </p>
      <slot />
      <button v-if="onde?.licao" type="button" class="botao" :aria-pressed="String(feita)" @click="alternarEstudada(onde.licao)">
        {{ feita ? '✓ Estudada' : 'Marcar como estudada' }}
      </button>
      <a v-if="onde?.secao === 'aulas'" class="botao" :href="documento" target="_blank" rel="noopener">Documento das aulas do Ammar (Google Docs)</a>
    </div>
    <div v-if="arabe" class="cabecalho-arabe" dir="rtl" lang="ar" aria-hidden="true">{{ arabe }}</div>
  </header>
</template>
