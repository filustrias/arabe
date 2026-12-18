<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

// Diz se este aparelho já guardou o site inteiro para usar sem internet.
const texto = ref('')
let vezes = 0
let relogio: ReturnType<typeof setTimeout> | undefined

function receber(e: MessageEvent) {
  if (!e.data?.estado) return
  const { guardados, total } = e.data
  if (guardados >= total) texto.value = 'Este aparelho já guardou o site inteiro: ele abre mesmo sem internet.'
  else {
    texto.value = `Guardando o site neste aparelho: ${guardados} de ${total} arquivos.`
    if (vezes++ < 60) relogio = setTimeout(perguntar, 2000)
  }
}
function perguntar() {
  navigator.serviceWorker.controller?.postMessage('estado')
  if (!navigator.serviceWorker.controller) relogio = setTimeout(perguntar, 1500)
}

onMounted(() => {
  if (!('serviceWorker' in navigator)) return
  navigator.serviceWorker.addEventListener('message', receber)
  perguntar()
})
onUnmounted(() => {
  clearTimeout(relogio)
  if ('serviceWorker' in navigator) navigator.serviceWorker.removeEventListener('message', receber)
})
</script>

<template>
  <span v-if="texto" class="sem-internet">{{ texto }}</span>
</template>
