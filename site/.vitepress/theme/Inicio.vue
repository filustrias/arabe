<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { withBase } from 'vitepress'
import { aulas, licoes, localizar, resumos, verbos } from './paginas'
import { carregar, estudadas, ultima } from './progresso'
import motor from './verbos.js'
import SemInternet from './SemInternet.vue'

const link = (arquivo: string) => withBase(`/${arquivo}.html`)
const retomar = computed(() => (ultima.value ? localizar(ultima.value) : null))
const verbo = ref(motor.verbos[0])
const sortear = () => { verbo.value = motor.verbos[Math.floor(Math.random() * motor.verbos.length)] }

onMounted(() => {
  carregar()
  sortear()
})
</script>

<template>
  <div class="inicio">
    <section class="capa">
      <div class="inicio-largura capa-dentro">
        <div>
          <h1>Árabe egípcio</h1>
          <p>Minhas notas de estudo do árabe falado no Egito: frases úteis, vocabulário e a gramática necessária para montá-las.</p>
          <a v-if="retomar" class="capa-botao" :href="link(retomar.pagina.arquivo)">Continuar: {{ retomar.licao ? `Lição ${retomar.licao}, ` : '' }}{{ retomar.pagina.titulo }}</a>
          <a v-else class="capa-botao" :href="link('intro')">Começar pelo alfabeto</a>
        </div>
        <div class="capa-arabe" dir="rtl" lang="ar">العامية المصرية</div>
      </div>
    </section>

    <nav class="inicio-largura entradas" aria-label="Partes do site">
      <a class="entrada entrada-vermelha" :href="link('resumos')">
        <span class="entrada-sinal" lang="ar">ع</span>
        <strong>Resumos de estudos meus</strong>
        <span>{{ resumos.reduce((n, g) => n + g.paginas.length, 0) }} páginas de gramática e temas de conversa</span>
      </a>
      <a class="entrada entrada-clara" :href="link('pimsleur')">
        <span class="entrada-sinal">01–30</span>
        <strong>Pimsleur</strong>
        <span>Áudio, diálogos e conceitos<template v-if="estudadas.length"> · {{ estudadas.length }} de {{ licoes.length }} estudadas</template></span>
      </a>
      <a class="entrada entrada-verde" :href="link('aulas')">
        <span class="entrada-sinal">3mmar</span>
        <strong>Aulas do 3mmar</strong>
        <span>{{ aulas.length }} aulas anotadas</span>
      </a>
    </nav>

    <section class="inicio-largura">
      <h2>O que queres dizer hoje?</h2>
      <div class="temas">
        <div v-for="g in resumos" :key="g.nome">
          <h3>{{ g.nome }}</h3>
          <ul>
            <li v-for="x in g.paginas" :key="x.arquivo">
              <a :href="link(x.arquivo)">{{ x.titulo }}<span dir="rtl" lang="ar">{{ x.arabe }}</span></a>
            </li>
          </ul>
        </div>
        <div>
          <h3>Verbos</h3>
          <ul>
            <li><a :href="link(verbos.arquivo)">170 verbos, com a conjugação<span dir="rtl" lang="ar">{{ verbos.arabe }}</span></a></li>
          </ul>
        </div>
      </div>
    </section>

    <section class="inicio-largura duas">
      <div class="sorteio">
        <h2>Um verbo ao acaso</h2>
        <p class="sorteio-arabe" dir="rtl" lang="ar">{{ verbo.ar }}</p>
        <p><strong>{{ verbo.pt }}</strong> · {{ verbo.fr }}</p>
        <p class="sorteio-frase"><span dir="rtl" lang="ar">{{ verbo.ex[0][1] }}</span><br>{{ verbo.ex[0][2] }}<br>{{ verbo.ex[0][0] }}</p>
        <div class="sorteio-acoes">
          <a class="botao" :href="`${link(verbos.arquivo)}#${verbo.fr}`">Ver a conjugação</a>
          <button type="button" class="botao" @click="sortear">Outro verbo</button>
        </div>
      </div>
      <div>
        <h2>Como usar</h2>
        <ul class="dicas">
          <li><strong>Lê o árabe primeiro.</strong> O franco (árabe em letras latinas) serve para conferir. Nas lições e nas aulas ele começa coberto: clica nas listras para ver.</li>
          <li><strong>No franco, alguns números são letras:</strong> <em>2</em> = <span dir="rtl">ء</span> ou <span dir="rtl">ق</span>, <em>3</em> = <span dir="rtl">ع</span>, <em>5</em> = <span dir="rtl">خ</span>, <em>7</em> = <span dir="rtl">ح</span>, <em>8</em> = <span dir="rtl">غ</span>. Os sons estão em <a :href="link('intro')">O alfabeto</a>.</li>
          <li><strong>Quase todo resumo termina com «Pratique».</strong> Diz as frases em voz alta antes de abrir as respostas.</li>
          <li><strong>No celular, como app:</strong> abre o site no Chrome (Android) ou no Safari (iPhone) e escolhe «Instalar app» ou «Adicionar à tela de início». Na primeira visita com internet, o site inteiro fica guardado no aparelho, menos os áudios do Pimsleur, que vêm do Google Drive. <SemInternet /></li>
          <li><strong>O botão «Aa»</strong>, no alto, muda as letras latinas, as árabes e o tamanho.</li>
        </ul>
        <img class="caligrafia" :src="withBase('/caligraphy.jpeg')" width="224" height="224" alt="Caligrafia árabe num círculo, com moldura de flores">
      </div>
    </section>
  </div>
</template>
