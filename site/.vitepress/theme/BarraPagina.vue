<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'
import { cobertos } from './cobertos'
import { francoComecaCoberto, localizar } from './paginas'
import Tocador from './Tocador.vue'

// Barra presa ao topo: o áudio (nas lições) e os botões que cobrem o franco e o português.
const { page } = useData()
const licao = computed(() => localizar(page.value.relativePath)?.licao ?? 0)
const francoVisivel = computed(() =>
  cobertos.franco.total.value ? cobertos.franco.todosVisiveis.value : !francoComecaCoberto(page.value.relativePath)
)
</script>

<template>
  <div class="barra">
    <Tocador v-if="licao" :key="licao" :licao="licao" />
    <div class="barra-botoes">
      <button type="button" class="botao" @click="cobertos.franco.mostrarTodos(!francoVisivel)">
        {{ francoVisivel ? 'Ocultar' : 'Mostrar' }} todo o franco
      </button>
      <button type="button" class="botao" @click="cobertos.pt.mostrarTodos(!cobertos.pt.todosVisiveis.value)">
        {{ cobertos.pt.todosVisiveis.value ? 'Ocultar' : 'Mostrar' }} o português
      </button>
    </div>
  </div>
</template>
