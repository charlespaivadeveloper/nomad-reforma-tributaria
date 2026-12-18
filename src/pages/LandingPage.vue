<template>
  <q-page>

    <!-- Hero -->
    <section class="banner-hero flex items-center justify-center text-white q-px-md">
      <div class="text-center" style="max-width: 760px">
        <q-badge color="accent" class="q-mb-md text-body2 q-px-md q-py-xs">
          Vigência: 2026–2034
        </q-badge>
        <h1 class="text-h3 text-weight-bold q-mt-none q-mb-md">
          Sua empresa está pronta para a Reforma Tributária?
        </h1>
        <p class="text-h6 text-blue-2 q-mb-xl">
          Descubra agora o impacto real do IBS e CBS na sua carga fiscal. Simulação gratuita, ano a ano, de 2026 a 2034.
        </p>
        <q-btn
          unelevated
          color="accent"
          label="Simular Agora — Grátis"
          to="/simulador"
          size="lg"
          icon-right="arrow_forward"
          class="q-px-xl"
        />
        <div class="text-caption text-blue-3 q-mt-md">
          Sem cadastro. Resultado imediato.
        </div>
      </div>
    </section>

    <!-- Stats bar -->
    <section class="bg-blue-9 text-white q-py-md">
      <div class="row justify-center q-col-gutter-xl q-px-md">
        <div v-for="stat in stats" :key="stat.label" class="col-6 col-sm-3 text-center">
          <div class="text-h5 text-weight-bold text-accent">{{ stat.value }}</div>
          <div class="text-caption text-blue-3">{{ stat.label }}</div>
        </div>
      </div>
    </section>

    <!-- Quem é mais afetado -->
    <section class="q-py-xl q-px-md bg-grey-1">
      <div class="row justify-center">
        <div class="col-12 col-md-10 col-lg-9">
          <div class="text-center q-mb-xl">
            <div class="text-overline text-primary">IMPACTO DA REFORMA</div>
            <h2 class="text-h4 text-weight-bold q-mt-xs q-mb-sm">Quem é mais afetado?</h2>
            <p class="text-body1 text-grey-7">
              A carga tributária para prestadores de serviços pode saltar de <strong>8,65%</strong> para até <strong>26,5%</strong> até 2034.
            </p>
          </div>
          <div class="row q-col-gutter-md">
            <div
              v-for="card in cardsImpacto"
              :key="card.titulo"
              class="col-12 col-sm-6 col-md-4"
            >
              <q-card flat bordered class="full-height" :style="`border-left: 4px solid ${card.cor}`">
                <q-card-section>
                  <q-icon :name="card.icone" :color="card.corNome" size="md" class="q-mb-sm" />
                  <div class="text-subtitle1 text-weight-bold q-mb-xs">{{ card.titulo }}</div>
                  <div class="text-body2 text-grey-7 q-mb-sm">{{ card.descricao }}</div>
                  <q-chip :color="card.chipColor" text-color="white" :icon="card.chipIcon" size="sm">
                    {{ card.chipLabel }}
                  </q-chip>
                </q-card-section>
              </q-card>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Para escritórios contábeis -->
    <section class="q-py-xl q-px-md bg-white">
      <div class="row justify-center">
        <div class="col-12 col-md-10 col-lg-9">
          <div class="row q-col-gutter-xl items-center">
            <div class="col-12 col-md-5">
              <div class="text-overline text-primary">PARA ESCRITÓRIOS CONTÁBEIS</div>
              <h2 class="text-h4 text-weight-bold q-mt-xs q-mb-md">
                Seus clientes vão perguntar.<br />
                <span class="text-primary">Você precisa ter a resposta.</span>
              </h2>
              <p class="text-body1 text-grey-7 q-mb-lg">
                O escritório que dominar a reforma tributária agora será referência no mercado pelos próximos 8 anos.
                Com a NomadReforma, você orienta seus clientes com dados reais, não suposições.
              </p>
              <q-btn
                unelevated
                color="primary"
                label="Experimentar grátis"
                to="/simulador"
                icon-right="arrow_forward"
              />
            </div>
            <div class="col-12 col-md-7">
              <div class="column q-gutter-md">
                <div
                  v-for="beneficio in beneficiosContador"
                  :key="beneficio.titulo"
                  class="row no-wrap items-start q-pa-md rounded-borders bg-blue-1"
                  style="border-radius: 8px"
                >
                  <q-icon :name="beneficio.icone" color="primary" size="sm" class="q-mr-md q-mt-xs" />
                  <div>
                    <div class="text-subtitle2 text-weight-bold q-mb-xs">{{ beneficio.titulo }}</div>
                    <div class="text-body2 text-grey-7">{{ beneficio.descricao }}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Como funciona -->
    <section class="q-py-xl q-px-md bg-grey-1">
      <div class="row justify-center">
        <div class="col-12 col-md-10 col-lg-9">
          <div class="text-center q-mb-xl">
            <div class="text-overline text-primary">COMO FUNCIONA</div>
            <h2 class="text-h4 text-weight-bold q-mt-xs">3 passos, resultado imediato</h2>
          </div>
          <div class="row q-col-gutter-lg">
            <div
              v-for="passo in passos"
              :key="passo.numero"
              class="col-12 col-md-4 text-center"
            >
              <q-avatar color="primary" text-color="white" size="56px" class="q-mb-md text-h5 text-weight-bold">
                {{ passo.numero }}
              </q-avatar>
              <div class="text-subtitle1 text-weight-bold q-mb-xs">{{ passo.titulo }}</div>
              <div class="text-body2 text-grey-7">{{ passo.descricao }}</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA final com captura de email -->
    <section class="bg-primary text-white q-py-xl q-px-md">
      <div class="row justify-center">
        <div class="col-12 col-md-8 col-lg-6 text-center">
          <q-icon name="notifications_active" size="48px" color="accent" class="q-mb-md" />
          <h2 class="text-h4 text-weight-bold q-mb-sm">Fique por dentro da reforma</h2>
          <p class="text-h6 text-blue-2 q-mb-xl">
            Receba atualizações sobre mudanças nas alíquotas, prazos e regulamentações. Sem spam.
          </p>

          <div class="row q-col-gutter-sm justify-center q-mb-md">
            <div class="col-12 col-sm-7">
              <q-input
                v-model="email"
                outlined
                placeholder="seu@email.com.br"
                bg-color="white"
                color="primary"
                dense
                :rules="[val => !!val || 'Informe o e-mail', val => /.+@.+\..+/.test(val) || 'E-mail inválido']"
                ref="emailInput"
                lazy-rules
              />
            </div>
            <div class="col-12 col-sm-auto">
              <q-btn
                unelevated
                color="accent"
                label="Receber atualizações"
                class="full-width"
                :loading="enviando"
                @click="enviarEmail"
              />
            </div>
          </div>

          <div v-if="emailEnviado" class="text-positive text-body2 q-mb-md">
            <q-icon name="check_circle" /> Obrigado! Você receberá nossas atualizações em breve.
          </div>

          <div class="q-mt-lg">
            <q-btn
              flat
              color="white"
              label="Ou acesse o simulador agora →"
              to="/simulador"
            />
          </div>
        </div>
      </div>
    </section>

  </q-page>
</template>

<script setup>
import { ref } from 'vue'

const email = ref('')
const enviando = ref(false)
const emailEnviado = ref(false)
const emailInput = ref(null)

async function enviarEmail() {
  const valid = await emailInput.value?.validate()
  if (!valid) return

  enviando.value = true
  // Simulação de envio — integrar Supabase aqui depois
  await new Promise((r) => setTimeout(r, 1000))
  enviando.value = false
  emailEnviado.value = true
  email.value = ''
}

const stats = [
  { value: '98 mil', label: 'Escritórios contábeis no Brasil' },
  { value: '7,3 mi', label: 'Empresas no Simples Nacional' },
  { value: '2026–2034', label: 'Período de transição' },
  { value: '+18 p.p.', label: 'Aumento médio para serviços' },
]

const cardsImpacto = [
  {
    titulo: 'Prestadores de Serviços',
    descricao: 'ISS (5%) substituído pelo IBS. Carga pode triplicar no regime de Lucro Presumido.',
    icone: 'engineering',
    cor: '#E53935',
    corNome: 'negative',
    chipColor: 'negative',
    chipIcon: 'trending_up',
    chipLabel: 'Impacto ALTO',
  },
  {
    titulo: 'Empresas de Tecnologia',
    descricao: 'Sem insumos físicos para deduzir créditos. Uma das categorias com maior impacto proporcional.',
    icone: 'computer',
    cor: '#E53935',
    corNome: 'negative',
    chipColor: 'negative',
    chipIcon: 'trending_up',
    chipLabel: 'Impacto ALTO',
  },
  {
    titulo: 'Consultoria e Advocacia',
    descricao: 'Serviços intelectuais com poucos créditos de insumos. Carga estimada: 26,5% em 2034.',
    icone: 'gavel',
    cor: '#FB8C00',
    corNome: 'warning',
    chipColor: 'warning',
    chipIcon: 'warning',
    chipLabel: 'Impacto MÉDIO-ALTO',
  },
  {
    titulo: 'Comércio Varejista',
    descricao: 'ICMS substituído pelo IBS. Maior cadeia de créditos. Impacto menor para empresas com insumos.',
    icone: 'storefront',
    cor: '#43A047',
    corNome: 'positive',
    chipColor: 'positive',
    chipIcon: 'check',
    chipLabel: 'Impacto MODERADO',
  },
  {
    titulo: 'Indústria',
    descricao: 'Principal beneficiada. Sistema não-cumulativo com crédito amplo de insumos.',
    icone: 'factory',
    cor: '#1565C0',
    corNome: 'primary',
    chipColor: 'primary',
    chipIcon: 'thumb_up',
    chipLabel: 'Pode REDUZIR',
  },
  {
    titulo: 'Escritórios Contábeis',
    descricao: 'Duplo desafio: impacto no próprio negócio + necessidade de orientar centenas de clientes.',
    icone: 'menu_book',
    cor: '#6A1B9A',
    corNome: 'purple',
    chipColor: 'purple',
    chipIcon: 'priority_high',
    chipLabel: 'Urgência CRÍTICA',
  },
]

const beneficiosContador = [
  {
    icone: 'query_stats',
    titulo: 'Oriente seus clientes com dados reais',
    descricao: 'Mostre o impacto exato da reforma para cada cliente: alíquota atual vs. projeção 2026–2034, em reais e percentual.',
  },
  {
    icone: 'people',
    titulo: 'Priorize quem precisa de atenção urgente',
    descricao: 'Identifique rapidamente quais clientes têm maior risco tributário e precisam revisar seu regime antes de 2027.',
  },
  {
    icone: 'workspace_premium',
    titulo: 'Destaque-se no mercado',
    descricao: 'Ofereça consultoria diferenciada em reforma tributária e seja o escritório de referência dos seus clientes nos próximos 8 anos.',
  },
]

const passos = [
  {
    numero: '1',
    titulo: 'Informe os dados',
    descricao: 'Faturamento anual, regime tributário e tipo de atividade. Sem CNPJ necessário.',
  },
  {
    numero: '2',
    titulo: 'Calculamos tudo',
    descricao: 'Comparamos PIS/Cofins/ISS/ICMS com CBS e IBS, seguindo o calendário de transição 2026–2034.',
  },
  {
    numero: '3',
    titulo: 'Receba o resultado',
    descricao: 'Gráfico e tabela completos com a evolução da carga tributária ano a ano.',
  },
]
</script>
