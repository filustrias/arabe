<script setup lang="ts">
import { withBase } from 'vitepress'
import { aulas } from './paginas'
</script>

<template>
  <div class="aulas">
    <a v-for="x in aulas" :key="x.arquivo" class="cartao aula" :href="withBase(`/${x.arquivo}.html`)">
      <span class="aula-dia" dir="rtl" lang="ar" aria-hidden="true">{{ x.arabe }}</span>
      <span><strong>{{ x.titulo }}</strong><span class="cartao-resumo">{{ x.resumo }}</span></span>
    </a>
  </div>
</template>
