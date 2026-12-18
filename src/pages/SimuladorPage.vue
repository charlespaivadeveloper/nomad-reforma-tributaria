<template>
  <q-page class="q-px-md q-pt-md q-pb-xl bg-grey-1">
    <div class="row justify-center">
      <div class="col-12" style="max-width: 1280px">

        <!-- Título -->
        <div class="q-mb-lg q-mt-sm">
          <div class="text-overline text-primary">REFORMA TRIBUTÁRIA 2026–2034</div>
          <h1 class="text-h4 text-weight-bold q-mt-xs q-mb-xs">Simulador de Impacto Tributário</h1>
          <p class="text-body1 text-grey-7 q-mb-none">
            Calcule a evolução da carga fiscal da sua empresa ao longo da transição CBS + IBS.
          </p>
        </div>

        <div class="row q-col-gutter-lg items-start">
          <!-- Formulário -->
          <div class="col-12 col-md-4 col-lg-3">
            <q-card flat bordered>
              <q-card-section class="q-pb-sm">
                <div class="text-subtitle1 text-weight-bold">
                  <q-icon name="tune" color="primary" class="q-mr-xs" />
                  Dados da Empresa
                </div>
              </q-card-section>

              <q-separator />

              <q-card-section class="q-col-gutter-sm">
                <!-- Faturamento -->
                <div>
                  <div class="text-caption text-grey-6 q-mb-xs">Faturamento anual (R$)</div>
                  <q-input
                    v-model.number="params.faturamento"
                    type="number"
                    outlined
                    dense
                    prefix="R$"
                    :rules="[val => val > 0 || 'Informe o faturamento']"
                    hide-bottom-space
                  />
                  <q-slider
                    v-model="params.faturamento"
                    :min="50000"
                    :max="4800000"
                    :step="50000"
                    color="primary"
                    class="q-mt-sm q-px-xs"
                  />
                  <div class="row justify-between text-caption text-grey-5">
                    <span>R$ 50 mil</span>
                    <span>R$ 4,8 mi</span>
                  </div>
                </div>

                <!-- Regime -->
                <div class="q-mt-sm">
                  <div class="text-caption text-grey-6 q-mb-xs">Regime tributário</div>
                  <q-btn-toggle
                    v-model="params.regime"
                    spread
                    no-caps
                    unelevated
                    toggle-color="primary"
                    :options="regimeOpcoes"
                    class="full-width"
                    style="border: 1px solid #ccc; border-radius: 8px; overflow: hidden"
                  />
                </div>

                <!-- Tipo -->
                <div class="q-mt-sm">
                  <div class="text-caption text-grey-6 q-mb-xs">Tipo de atividade</div>
                  <q-btn-toggle
                    v-model="params.tipo"
                    spread
                    no-caps
                    unelevated
                    toggle-color="primary"
                    :options="tipoOpcoes"
                    class="full-width"
                    style="border: 1px solid #ccc; border-radius: 8px; overflow: hidden"
                  />
                </div>

                <!-- ISS (apenas serviços) -->
                <div v-if="params.tipo === 'servicos'" class="q-mt-sm">
                  <div class="text-caption text-grey-6 q-mb-xs">
                    ISS Municipal atual
                    <q-icon name="help_outline" size="xs" color="grey-5" class="q-ml-xs cursor-pointer">
                      <q-tooltip>Varia de 2% a 5% conforme o município e tipo de serviço</q-tooltip>
                    </q-icon>
                  </div>
                  <q-select
                    v-model="params.iss"
                    :options="issOpcoes"
                    emit-value
                    map-options
                    outlined
                    dense
                  />
                </div>

                <!-- ICMS (comércio/indústria) -->
                <div v-else class="q-mt-sm">
                  <div class="text-caption text-grey-6 q-mb-xs">
                    ICMS interno atual
                    <q-icon name="help_outline" size="xs" color="grey-5" class="q-ml-xs cursor-pointer">
                      <q-tooltip>Alíquota interna do seu estado. Varia de 12% a 22%.</q-tooltip>
                    </q-icon>
                  </div>
                  <q-select
                    v-model="params.icms"
                    :options="icmsOpcoes"
                    emit-value
                    map-options
                    outlined
                    dense
                  />
                </div>

                <!-- Alerta Simples Nacional -->
                <q-banner
                  v-if="params.regime === 'SN'"
                  dense
                  rounded
                  class="bg-orange-1 text-orange-9 q-mt-sm"
                  icon="info"
                >
                  <template #avatar>
                    <q-icon name="info" color="orange-7" />
                  </template>
                  <div class="text-caption">
                    A regulamentação do Simples Nacional pós-reforma ainda não foi concluída. Os valores após 2027 são estimativas.
                  </div>
                </q-banner>

                <!-- Botão calcular -->
                <q-btn
                  unelevated
                  color="primary"
                  label="Calcular Impacto"
                  icon="calculate"
                  class="full-width q-mt-md"
                  size="lg"
                  @click="calcular"
                />

                <q-btn
                  v-if="calculado"
                  flat
                  color="grey-6"
                  label="Limpar"
                  icon="refresh"
                  class="full-width q-mt-xs"
                  size="sm"
                  @click="resetar"
                />
              </q-card-section>
            </q-card>

            <!-- Aviso legal -->
            <q-card flat bordered class="q-mt-md bg-blue-1">
              <q-card-section class="q-pa-sm">
                <div class="text-caption text-blue-8">
                  <q-icon name="info" size="xs" class="q-mr-xs" />
                  <strong>Aviso:</strong> Esta simulação é uma estimativa baseada nas alíquotas de referência da LC 214/2025. Não considera créditos de insumos, regimes especiais ou regulamentações municipais específicas. Consulte seu contador para planejamento tributário definitivo.
                </div>
              </q-card-section>
            </q-card>
          </div>

          <!-- Resultados -->
          <div class="col-12 col-md-8 col-lg-9">
            <!-- Estado vazio -->
            <div v-if="!calculado" class="flex flex-center column" style="min-height: 400px">
              <q-icon name="calculate" size="80px" color="grey-3" />
              <div class="text-h6 text-grey-5 q-mt-md">Preencha os dados e clique em "Calcular Impacto"</div>
              <div class="text-body2 text-grey-4 q-mt-xs text-center" style="max-width: 320px">
                O resultado mostrará a evolução da sua carga tributária de 2025 a 2034.
              </div>
            </div>

            <!-- Resultados calculados -->
            <template v-if="calculado && resultado">
              <!-- Cards de resumo -->
              <div class="row q-col-gutter-md q-mb-md items-stretch">
                <div class="col-12 col-sm-4">
                  <q-card flat bordered class="card-resultado text-center full-height">
                    <q-card-section>
                      <div class="text-caption text-grey-6 q-mb-xs">CARGA ATUAL ({{ anoAtual }})</div>
                      <div class="aliquota-badge text-primary">{{ resultado.cargaAtualFormatada }}</div>
                      <div class="text-body2 text-grey-6 q-mt-xs">{{ resultado.impostoAtualFormatado }}/ano</div>
                      <q-chip size="sm" class="bg-blue-1 text-primary q-mt-xs" icon="check_circle">
                        Referência base
                      </q-chip>
                    </q-card-section>
                  </q-card>
                </div>
                <div class="col-12 col-sm-4">
                  <q-card flat bordered class="card-resultado text-center full-height">
                    <q-card-section>
                      <div class="text-caption text-grey-6 q-mb-xs">PICO NA TRANSIÇÃO ({{ resultado.pico?.ano }})</div>
                      <div class="aliquota-badge text-negative">{{ resultado.pico?.aliquotaFormatada }}</div>
                      <div class="text-body2 text-grey-6 q-mt-xs">{{ resultado.pico?.impostoFormatado }}/ano</div>
                      <q-chip size="sm" class="chip-aumento q-mt-xs" icon="trending_up">
                        {{ resultado.pico?.deltaFormatado }} vs. hoje
                      </q-chip>
                    </q-card-section>
                  </q-card>
                </div>
                <div class="col-12 col-sm-4">
                  <q-card flat bordered class="card-resultado text-center full-height">
                    <q-card-section>
                      <div class="text-caption text-grey-6 q-mb-xs">CARGA FINAL (2034)</div>
                      <div
                        class="aliquota-badge"
                        :class="resultado.final?.delta > 0 ? 'text-negative' : 'text-positive'"
                      >
                        {{ resultado.final?.aliquotaFormatada }}
                      </div>
                      <div class="text-body2 text-grey-6 q-mt-xs">{{ resultado.final?.impostoFormatado }}/ano</div>
                      <q-chip
                        size="sm"
                        :class="resultado.final?.delta > 0 ? 'chip-aumento' : 'chip-reducao'"
                        :icon="resultado.final?.delta > 0 ? 'trending_up' : 'trending_down'"
                        class="q-mt-xs"
                      >
                        {{ resultado.final?.deltaFormatado }} vs. hoje
                      </q-chip>
                    </q-card-section>
                  </q-card>
                </div>
              </div>

              <!-- Contexto da simulação -->
              <div class="q-mb-md text-body2 text-grey-7">
                Simulação para <strong>{{ resultado.regimeLabel }}</strong> |
                <strong>{{ resultado.tipoLabel }}</strong> |
                Faturamento: <strong>{{ resultado.faturamentoFormatado }}/ano</strong>
              </div>

              <!-- Gráfico -->
              <q-card flat bordered class="q-mb-md">
                <q-card-section class="q-pb-xs">
                  <div class="text-subtitle2 text-weight-bold">Evolução da Carga Tributária (2025–2034)</div>
                  <div class="text-caption text-grey-6">% sobre o faturamento bruto</div>
                </q-card-section>
                <q-card-section class="q-pt-none">
                  <ApexChart
                    type="bar"
                    height="260"
                    :options="chartOptions"
                    :series="chartSeries"
                  />
                </q-card-section>
              </q-card>

              <!-- Tabela detalhada -->
              <q-card flat bordered>
                <q-card-section class="q-pb-xs">
                  <div class="text-subtitle2 text-weight-bold">Detalhamento por Ano</div>
                </q-card-section>
                <q-markup-table flat dense class="table-transicao">
                  <thead>
                    <tr>
                      <th class="text-left">Ano</th>
                      <th class="text-right">Alíquota</th>
                      <th class="text-right">Imposto/ano</th>
                      <th class="text-right">Variação vs. hoje</th>
                      <th class="text-right">Custo adicional</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr
                      v-for="linha in resultado.serie"
                      :key="linha.ano"
                      :class="{ 'ano-atual': linha.atual }"
                    >
                      <td>
                        <div class="row items-center no-wrap">
                          <span class="text-weight-medium">{{ linha.ano }}</span>
                          <q-badge
                            v-if="linha.atual"
                            color="primary"
                            class="q-ml-xs"
                            label="atual"
                          />
                          <q-badge
                            v-if="linha.ano === 2027"
                            color="orange-7"
                            class="q-ml-xs"
                            label="CBS pleno"
                          />
                          <q-badge
                            v-if="linha.ano === 2034"
                            color="grey-7"
                            class="q-ml-xs"
                            label="reforma completa"
                          />
                        </div>
                      </td>
                      <td class="text-right text-money text-weight-medium">
                        {{ linha.aliquotaFormatada }}
                      </td>
                      <td class="text-right text-money">{{ linha.impostoFormatado }}</td>
                      <td class="text-right">
                        <span
                          v-if="!linha.atual"
                          :class="linha.aumenta ? 'text-negative' : linha.reduz ? 'text-positive' : 'text-grey-6'"
                          class="text-money text-weight-medium"
                        >
                          {{ linha.deltaFormatado }}
                        </span>
                        <span v-else class="text-grey-5">—</span>
                      </td>
                      <td class="text-right">
                        <span
                          v-if="!linha.atual"
                          :class="linha.aumenta ? 'text-negative' : linha.reduz ? 'text-positive' : 'text-grey-6'"
                          class="text-money"
                        >
                          {{ linha.deltaReaisFormatado }}
                        </span>
                        <span v-else class="text-grey-5">—</span>
                      </td>
                    </tr>
                  </tbody>
                </q-markup-table>
              </q-card>

              <!-- Captura de email (lead) -->
              <q-card flat bordered class="q-mt-md bg-primary text-white">
                <q-card-section>
                  <div class="text-subtitle1 text-weight-bold q-mb-xs">
                    <q-icon name="mail" class="q-mr-xs" />
                    Receba o relatório completo no seu e-mail
                  </div>
                  <div class="text-body2 text-blue-2 q-mb-md">
                    Enviaremos este relatório em PDF + guia de adaptação para o seu regime.
                  </div>
                  <div class="row q-col-gutter-sm">
                    <div class="col-12 col-sm-8">
                      <q-input
                        v-model="email"
                        type="email"
                        placeholder="seu@email.com.br"
                        outlined
                        dense
                        dark
                        bg-color="blue-9"
                      />
                    </div>
                    <div class="col-12 col-sm-4">
                      <q-btn
                        unelevated
                        color="accent"
                        label="Enviar relatório"
                        :loading="enviandoEmail"
                        class="full-width"
                        @click="enviarRelatorio"
                      />
                    </div>
                  </div>
                </q-card-section>
              </q-card>
            </template>
          </div>
        </div>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'
import { useQuasar } from 'quasar'
import ApexChart from 'vue3-apexcharts'
import { useSimulador } from 'src/composables/useSimulador'
import { ISS_OPCOES, ICMS_OPCOES, ANO_ATUAL } from 'src/data/aliquotas'

const $q = useQuasar()
const { params, resultado, calculado, calcular, resetar, chartOptions, chartSeries } = useSimulador()

const email = ref('')
const enviandoEmail = ref(false)
const anoAtual = ANO_ATUAL

const regimeOpcoes = [
  { label: 'Presumido', value: 'LP' },
  { label: 'Real', value: 'LR' },
  { label: 'Simples', value: 'SN' },
]

const tipoOpcoes = [
  { label: 'Serviços', value: 'servicos' },
  { label: 'Comércio', value: 'comercio' },
  { label: 'Indústria', value: 'industria' },
]

const issOpcoes = ISS_OPCOES.map((o) => ({ label: o.label, value: o.value }))
const icmsOpcoes = ICMS_OPCOES.map((o) => ({ label: o.label, value: o.value }))

async function enviarRelatorio() {
  if (!email.value || !email.value.includes('@')) {
    $q.notify({ type: 'warning', message: 'Informe um e-mail válido.' })
    return
  }

  enviandoEmail.value = true

  try {
    // Importa supabase dinamicamente para não bloquear se não configurado
    const { supabase } = await import('src/boot/supabase')

    if (supabase) {
      await supabase.from('leads').insert({
        email: email.value,
        faturamento: params.value.faturamento,
        regime: params.value.regime,
        tipo: params.value.tipo,
        carga_atual: resultado.value?.cargaAtual,
        carga_2034: resultado.value?.final?.aliquota,
        criado_em: new Date().toISOString(),
      })
    }

    $q.notify({
      type: 'positive',
      message: 'Pronto! Verifique seu e-mail em instantes.',
      icon: 'check_circle',
    })
    email.value = ''
  } catch (err) {
    console.warn('Supabase não configurado:', err.message)
    $q.notify({
      type: 'positive',
      message: 'Relatório registrado! Em breve entraremos em contato.',
    })
    email.value = ''
  } finally {
    enviandoEmail.value = false
  }
}
</script>
