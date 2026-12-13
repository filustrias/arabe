<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
import motor from './verbos.js'

interface Verbo { g: string; pt: string; r: string; ar: string; fr: string; o: any; part: string[] | null; nota: string; ex: string[][] }
const todos = motor.verbos as Verbo[]
const temas = [...new Set(todos.map((x) => x.g))]

const busca = ref('')
const tema = ref('')
const atual = ref<Verbo | null>(null)
const tempo = ref('presente')
const neg = ref(false)
const lista = ref<HTMLElement>()
const painel = ref<HTMLElement>()

const simples = (s: string) =>
  s.toLowerCase().normalize('NFD').replace(/[̀-ًͯ-ٕ]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي')
const ital = (s: string) => s.replace(/\*([^*]+)\*/g, '<em>$1</em>')
const indice = new Map(todos.map((x) => [x.fr, simples([x.pt, x.fr, x.ar, x.r.replace(/ /g, ''), x.part?.slice(0, 3).join(' ') ?? ''].join(' '))]))

const achados = computed(() => {
  const q = simples(busca.value.trim())
  return todos.filter((x) => (!tema.value || x.g === tema.value) && (!q || indice.get(x.fr)!.includes(q)))
})
const porTema = computed(() => temas.map((g) => ({ g, verbos: achados.value.filter((x) => x.g === g) })).filter((b) => b.verbos.length))

const notas: Record<string, string> = {
  lazem: '*Lazem* não muda; só o verbo muda com a pessoa. *Mesh lazem* quer dizer «não é preciso».',
  momken: '*Momken* não muda. Serve para pedir licença, pedir um favor ou dizer que algo é possível. *Mesh momken* é «não é possível». Para «conseguir, ser capaz», usa-se *a2dar* (consigo) e *ma2darsh* (não consigo), também com o verbo sem *b-*.'
}
const linhas = computed(() => {
  const x = atual.value
  if (!x || (tempo.value === 'imperativo' && x.o.semImp)) return []
  return (motor.pessoas as string[][])
    .map((p, i) => ({ p, i }))
    .filter((l) => tempo.value !== 'imperativo' || [1, 2, 6].includes(l.i))
    .map((l) => ({ ...l, c: motor.conjugar(x, tempo.value, l.i, neg.value) }))
})
const participio = computed(() => (atual.value ? motor.participio(atual.value, neg.value) : null))

async function abrir(x: Verbo, rolarLista = false) {
  atual.value = x
  history.replaceState(history.state, '', '#' + x.fr)
  await nextTick()
  if (rolarLista && lista.value) {
    const b = lista.value.querySelector<HTMLElement>(`[data-v="${x.fr}"]`)
    if (b) lista.value.scrollTop = b.offsetTop - 70
  }
  const topo = painel.value?.getBoundingClientRect().top ?? 0
  if (topo < 0 || topo > innerHeight * 0.7) painel.value?.scrollIntoView({ block: 'start' })
}
function escolherTema(g: string) {
  tema.value = g
  if (lista.value) lista.value.scrollTop = 0
}
function sortear() {
  const outros = achados.value.filter((x) => x.fr !== atual.value?.fr)
  if (outros.length) abrir(outros[Math.floor(Math.random() * outros.length)], true)
}
async function doEndereco() {
  const h = decodeURIComponent(location.hash.slice(1))
  const x = todos.find((v) => v.fr === h)
  if (!x || x.fr === atual.value?.fr) return
  busca.value = tema.value = ''
  await nextTick()
  abrir(x, true)
}
onMounted(() => {
  doEndereco()
  addEventListener('hashchange', doEndereco)
})
onUnmounted(() => removeEventListener('hashchange', doEndereco))
</script>

<template>
  <div class="vb-barra">
    <input v-model="busca" type="search" placeholder="Buscar em português, franco ou árabe" aria-label="Buscar verbo">
    <button type="button" class="botao" @click="sortear">Sortear um verbo</button>
  </div>
  <div class="vb-op" role="group" aria-label="Tema">
    <button v-for="g in ['', ...temas]" :key="g" type="button" class="vb-bt" :aria-pressed="tema === g ? 'true' : 'false'" @click="escolherTema(g)">{{ g || 'Todos' }}</button>
  </div>

  <div class="vb">
    <nav ref="lista" class="vb-lista" aria-label="Verbos">
      <template v-for="b in porTema" :key="b.g">
        <p class="vb-tema">{{ b.g }}</p>
        <button v-for="x in b.verbos" :key="x.fr" type="button" class="vb-item" :data-v="x.fr" :aria-current="x.fr === atual?.fr ? 'true' : undefined" @click="abrir(x)">
          <span>{{ x.pt }}</span><span dir="rtl" lang="ar">{{ x.ar }}</span>
          <small>{{ x.fr }}</small><small dir="rtl" lang="ar">{{ x.r }}</small>
        </button>
      </template>
      <p v-if="!achados.length" class="vb-vazio">Nenhum verbo encontrado.</p>
    </nav>

    <div ref="painel" class="vb-painel" aria-live="polite">
      <template v-if="!atual">
        <h2>Como funciona</h2>
        <p>Quase todo verbo árabe nasce de <strong>três consoantes</strong>, a raiz. De <span dir="rtl">ك ت ب</span> (k-t-b) vêm <em>katab</em> (escreveu), <em>kateb</em> (que escreveu) e <em>ketab</em> (livro).</p>
        <p>O verbo aparece na lista na forma «ele fez», como nos dicionários: <em>katab</em>. Ao abrir um verbo, tu escolhes o tempo e a forma afirmativa ou negativa:</p>
        <ul>
          <li><strong>Presente:</strong> <em>b-</em> na frente: <em>bakteb</em> (escrevo).</li>
          <li><strong>Passado:</strong> a terminação mostra a pessoa: <em>katabt</em> (escrevi).</li>
          <li><strong>Futuro:</strong> <em>h-</em> na frente: <em>hakteb</em> (vou escrever).</li>
          <li><strong>Ter que:</strong> <em>lazem</em> e o verbo sem <em>b-</em>: <em>lazem akteb</em> (tenho que escrever).</li>
          <li><strong>Poder:</strong> <em>momken</em> e o verbo sem <em>b-</em>: <em>momken akteb?</em> (posso escrever?). A mesma forma serve depois de <em>3ayez</em> (quero): <em>3ayez akteb</em>.</li>
          <li><strong>Imperativo:</strong> <em>ekteb!</em> (escreve!).</li>
          <li><strong>Negativa:</strong> <em>ma…sh</em> em volta do verbo no presente, no passado e no imperativo; <em>mesh</em> antes do verbo no futuro, e antes de <em>lazem</em> e <em>momken</em>.</li>
        </ul>
      </template>

      <template v-else>
        <div class="vb-topo">
          <div>
            <h2>{{ atual.pt }}</h2>
            <p><strong>{{ atual.fr }}</strong> (ele, no passado)</p>
            <div class="vb-raiz"><b>Raiz</b><span dir="rtl" lang="ar"><i v-for="(c, i) in atual.r.split(' ')" :key="i">{{ c }}</i></span></div>
          </div>
          <span class="vb-ar" dir="rtl" lang="ar">{{ atual.ar }}</span>
        </div>
        <p v-html="ital(atual.nota)"></p>

        <h3>Conjugação</h3>
        <div class="vb-op" role="group" aria-label="Tempo">
          <button v-for="t in motor.tempos" :key="t[0]" type="button" class="vb-bt" :aria-pressed="tempo === t[0] ? 'true' : 'false'" @click="tempo = t[0]">{{ t[1] }}</button>
        </div>
        <div class="vb-op" role="group" aria-label="Forma">
          <button type="button" class="vb-bt" :aria-pressed="neg ? 'false' : 'true'" @click="neg = false">Afirmativa</button>
          <button type="button" class="vb-bt" :aria-pressed="neg ? 'true' : 'false'" @click="neg = true">Negativa</button>
        </div>
        <p v-if="!linhas.length">Este verbo não se usa no imperativo.</p>
        <template v-else>
          <div class="tabela">
            <table>
              <thead><tr><th>Pessoa</th><th class="vb-dir">Pronome</th><th>Franco</th><th class="vb-dir">Verbo</th><th>Franco</th></tr></thead>
              <tbody>
                <tr v-for="l in linhas" :key="l.i">
                  <td>{{ l.p[0] }}</td>
                  <td class="vb-dir"><span dir="rtl">{{ l.p[1] }}</span></td>
                  <td>{{ l.p[2] }}</td>
                  <td class="vb-dir"><span dir="rtl">{{ l.c.ar }}</span></td>
                  <td><span class="vb-muda">{{ l.c.fr[0] }}</span>{{ l.c.fr[1] }}<span class="vb-muda">{{ l.c.fr[2] }}</span></td>
                </tr>
              </tbody>
            </table>
          </div>
          <p class="vb-nota">Em vermelho, o que muda com a pessoa, o tempo e a negação.</p>
          <p v-if="notas[tempo]" class="vb-nota" v-html="ital(notas[tempo])"></p>
        </template>

        <h3>Particípio</h3>
        <p v-if="!participio">Este verbo não tem particípio em uso.</p>
        <template v-else>
          <p><span v-if="neg">Negativa com <em>mesh</em>. </span>Sentido: <strong>{{ atual.part?.[3] }}</strong>.</p>
          <div class="tabela">
            <table>
              <thead><tr><th>Para</th><th class="vb-dir">Árabe</th><th>Franco</th></tr></thead>
              <tbody>
                <tr v-for="l in participio" :key="l[0]"><td>{{ l[0] }}</td><td class="vb-dir"><span dir="rtl">{{ l[1] }}</span></td><td>{{ l[2] }}</td></tr>
              </tbody>
            </table>
          </div>
        </template>

        <h3>Frases de exemplo</h3>
        <div class="vb-frases">
          <div v-for="e in atual.ex" :key="e[2]">
            <span class="fala-ar" dir="rtl" lang="ar">{{ e[1] }}</span>
            <span>{{ e[2] }}</span>
            <span class="fala-pt">{{ e[0] }}</span>
          </div>
        </div>
      </template>
    </div>
  </div>
</template>
