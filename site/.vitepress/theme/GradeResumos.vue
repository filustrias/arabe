<script setup lang="ts">
import { withBase } from 'vitepress'
import { resumos } from './paginas'
</script>

<template>
  <section v-for="g in resumos" :key="g.nome" class="grupo">
    <h2>{{ g.nome }}</h2>
    <div class="grade">
      <a v-for="x in g.paginas" :key="x.arquivo" class="cartao" :href="withBase(`/${x.arquivo}.html`)">
        <span class="cartao-arabe" dir="rtl" lang="ar">{{ x.arabe }}</span>
        <strong>{{ x.titulo }}</strong>
        <span class="cartao-resumo">{{ x.resumo }}</span>
      </a>
    </div>
  </section>
</template>
