<script setup lang="ts">
import { onMounted } from 'vue'
import { withBase } from 'vitepress'
import { licoes } from './paginas'
import { carregar, estudadas } from './progresso'

onMounted(carregar)
</script>

<template>
  <p class="progresso">
    <span class="progresso-barra"><span :style="{ width: `${(estudadas.length / licoes.length) * 100}%` }"></span></span>
    {{ estudadas.length }} de {{ licoes.length }} estudadas
  </p>
  <div class="grade grade-licoes">
    <a v-for="(x, i) in licoes" :key="x.arquivo" class="cartao licao" :class="{ feita: estudadas.includes(i + 1) }" :href="withBase(`/${x.arquivo}.html`)">
      <span class="licao-numero">{{ String(i + 1).padStart(2, '0') }}</span>
      <span class="licao-arabe" dir="rtl" lang="ar" aria-hidden="true">{{ x.arabe }}</span>
      <strong>{{ x.titulo }}</strong>
      <span v-if="estudadas.includes(i + 1)" class="licao-feita">✓ Estudada</span>
    </a>
  </div>
</template>
