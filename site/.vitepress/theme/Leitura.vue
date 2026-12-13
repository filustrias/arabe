<script setup lang="ts">
import { onMounted, onUnmounted, reactive, ref } from 'vue'

// Painel «Aa»: letras latinas, letras árabes e tamanho. O valor vazio é o padrão.
const grupos = [
  { chave: 'fonte', nome: 'Letras latinas', opcoes: [['', 'Source Sans', 'Latina Sans'], ['serif', 'Literata', 'Latina Serif'], ['inter', 'Inter', 'Latina Inter']] },
  { chave: 'arabe', nome: 'Letras árabes', opcoes: [['', 'Noto Naskh', 'Arabe Naskh'], ['cairo', 'Cairo', 'Arabe Cairo'], ['plex', 'IBM Plex', 'Arabe Plex'], ['amiri', 'Amiri', 'Arabe Amiri']] },
  { chave: 'tamanho', nome: 'Tamanho', opcoes: [['p', 'A−', ''], ['', 'A', ''], ['g', 'A+', '']] }
]

const aberto = ref(false)
const raiz = ref<HTMLElement>()
const atual = reactive<Record<string, string>>({ fonte: '', arabe: '', tamanho: '' })

function escolher(chave: string, valor: string) {
  atual[chave] = valor
  if (valor) document.documentElement.dataset[chave] = valor
  else delete document.documentElement.dataset[chave]
  try {
    if (valor) localStorage.setItem('leitura-' + chave, valor)
    else localStorage.removeItem('leitura-' + chave)
  } catch {}
}

const fora = (e: Event) => { if (!raiz.value?.contains(e.target as Node)) aberto.value = false }
const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') aberto.value = false }

onMounted(() => {
  for (const g of grupos) {
    const v = document.documentElement.dataset[g.chave] ?? ''
    atual[g.chave] = g.opcoes.some((o) => o[0] === v) ? v : ''
  }
  document.addEventListener('click', fora)
  document.addEventListener('keydown', esc)
})
onUnmounted(() => {
  document.removeEventListener('click', fora)
  document.removeEventListener('keydown', esc)
})
</script>

<template>
  <div ref="raiz" class="leitura">
    <button type="button" class="leitura-botao" :aria-expanded="String(aberto)" aria-label="Fonte e tamanho do texto" title="Fonte e tamanho do texto" @click="aberto = !aberto">Aa</button>
    <div v-if="aberto" class="leitura-painel">
      <template v-for="g in grupos" :key="g.chave">
        <p>{{ g.nome }}</p>
        <div class="leitura-opcoes" :class="`leitura-${g.chave}`" role="group" :aria-label="g.nome">
          <button v-for="o in g.opcoes" :key="o[0]" type="button" :aria-pressed="String(atual[g.chave] === o[0])" :style="o[2] && g.chave === 'fonte' ? { fontFamily: `'${o[2]}'` } : {}" @click="escolher(g.chave, o[0])">
            <span v-if="g.chave === 'arabe'" class="leitura-amostra" dir="rtl" lang="ar" :style="{ fontFamily: `'${o[2]}'` }">عربي مصري</span>{{ o[1] }}
          </button>
        </div>
      </template>
    </div>
  </div>
</template>
