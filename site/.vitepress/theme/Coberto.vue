<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from 'vue'
import { useData } from 'vitepress'
import { cobertos, type Tipo } from './cobertos'
import { francoComecaCoberto } from './paginas'

// Trecho que pode ficar escondido atrás de listras até ser clicado.
const props = defineProps<{ tipo: Tipo }>()
const { page } = useData()
const visivel = ref(!(props.tipo === 'franco' && francoComecaCoberto(page.value.relativePath)))

// Enquanto nunca foi coberto é texto comum, que se pode selecionar e copiar.
const botao = ref(!visivel.value)
watch(visivel, (v) => { if (!v) botao.value = true })

onMounted(() => cobertos[props.tipo].registrar(visivel))
onUnmounted(() => cobertos[props.tipo].remover(visivel))
</script>

<template>
  <button
    v-if="botao"
    type="button"
    class="coberto"
    :aria-expanded="String(visivel)"
    :aria-label="visivel ? undefined : tipo === 'franco' ? 'Mostrar o franco' : 'Mostrar o português'"
    @click="visivel = !visivel"
  ><span class="coberto-texto"><slot /></span></button>
  <span v-else><slot /></span>
</template>
