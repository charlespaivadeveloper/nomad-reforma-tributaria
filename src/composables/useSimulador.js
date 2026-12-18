import { ref, computed } from 'vue'
import {
  ALIQUOTAS_CBS_IBS,
  ALIQUOTAS_PIS_COFINS,
  SIMPLES_ANEXO_III,
  SIMPLES_ANEXO_I,
  COEF_IBS,
  COEF_CBS,
  COEF_ICMS_ISS,
  ANOS_SIMULACAO,
  ANO_ATUAL,
} from 'src/data/aliquotas'

function calcularSimples(faturamento, anexo) {
  const tabela = anexo === 'III' ? SIMPLES_ANEXO_III : SIMPLES_ANEXO_I
  const faixa = tabela.find((f) => faturamento <= f.max) ?? tabela[tabela.length - 1]
  const aliquotaEfetiva = (faturamento * faixa.aliquota - faixa.deducao) / faturamento
  return Math.max(aliquotaEfetiva, 0)
}

function calcularCargaAtual(params) {
  const { faturamento, regime, tipo, iss, icms } = params

  if (regime === 'SN') {
    const anexo = tipo === 'comercio' ? 'I' : 'III'
    return calcularSimples(faturamento, anexo)
  }

  const pisCofins = ALIQUOTAS_PIS_COFINS[regime]
  const impostoConsumo = tipo === 'servicos' ? iss : icms

  return pisCofins.PIS + pisCofins.COFINS + impostoConsumo
}

function calcularCargaAno(params, ano) {
  const { faturamento, regime, tipo, iss, icms } = params

  // Simples Nacional tem regra diferente na transição
  if (regime === 'SN') {
    if (ano <= 2026) {
      const anexo = tipo === 'comercio' ? 'I' : 'III'
      return calcularSimples(faturamento, anexo)
    }
    // Após 2027: Simples vai ser reformulado (ainda não regulamentado)
    // Usamos estimativa conservadora: carga atual + crescimento gradual do IBS
    const cargaBase = calcularSimples(faturamento, tipo === 'comercio' ? 'I' : 'III')
    const ajuste = COEF_IBS[ano] * 0.03 // ajuste estimado de até 3pp em 2034
    return Math.min(cargaBase + ajuste, 0.33)
  }

  const pisCofins = ALIQUOTAS_PIS_COFINS[regime]
  const impostoConsumo = tipo === 'servicos' ? iss : icms

  if (ano <= 2026) {
    return pisCofins.PIS + pisCofins.COFINS + impostoConsumo
  }

  // 2027+: CBS substitui PIS/Cofins, IBS cresce, ICMS/ISS reduz
  const cargaCBS = COEF_CBS[ano] * ALIQUOTAS_CBS_IBS.CBS
  const cargaIBS = COEF_IBS[ano] * ALIQUOTAS_CBS_IBS.IBS
  const cargaOldIndireto = COEF_ICMS_ISS[ano] * impostoConsumo

  const total = cargaCBS + cargaIBS + cargaOldIndireto
  return Math.min(total, ALIQUOTAS_CBS_IBS.TETO)
}

function formatarMoeda(valor) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(valor)
}

function formatarPercentual(valor, casas = 2) {
  return (valor * 100).toFixed(casas).replace('.', ',') + '%'
}

export function useSimulador() {
  const params = ref({
    faturamento: 1200000,
    regime: 'LP',
    tipo: 'servicos',
    iss: 0.05,
    icms: 0.18,
  })

  const resultado = ref(null)
  const calculado = ref(false)

  const cargaAtual = computed(() => {
    if (!calculado.value) return null
    return calcularCargaAtual(params.value)
  })

  function calcular() {
    const fat = params.value.faturamento
    const cargaAtualAliq = calcularCargaAtual(params.value)

    const serieAnos = ANOS_SIMULACAO.map((ano) => {
      const aliquota = calcularCargaAno(params.value, ano)
      const imposto = fat * aliquota
      const delta = aliquota - cargaAtualAliq
      const deltaReais = imposto - fat * cargaAtualAliq

      return {
        ano,
        aliquota,
        aliquotaFormatada: formatarPercentual(aliquota),
        imposto,
        impostoFormatado: formatarMoeda(imposto),
        delta,
        deltaFormatado: (delta >= 0 ? '+' : '') + formatarPercentual(delta),
        deltaReais,
        deltaReaisFormatado: (deltaReais >= 0 ? '+' : '') + formatarMoeda(deltaReais),
        atual: ano === ANO_ATUAL,
        aumenta: delta > 0.001,
        reduz: delta < -0.001,
      }
    })

    const pico = serieAnos.reduce((max, item) => (item.aliquota > max.aliquota ? item : max))
    const final = serieAnos.find((s) => s.ano === 2034)
    const anoAtualData = serieAnos.find((s) => s.ano === ANO_ATUAL)

    resultado.value = {
      params: { ...params.value },
      cargaAtual: cargaAtualAliq,
      cargaAtualFormatada: formatarPercentual(cargaAtualAliq),
      impostoAtual: fat * cargaAtualAliq,
      impostoAtualFormatado: formatarMoeda(fat * cargaAtualAliq),
      pico,
      final,
      serie: serieAnos,
      faturamentoFormatado: formatarMoeda(fat),
      regimeLabel: { LP: 'Lucro Presumido', LR: 'Lucro Real', SN: 'Simples Nacional' }[params.value.regime],
      tipoLabel: { servicos: 'Serviços', comercio: 'Comércio', industria: 'Indústria' }[params.value.tipo],
      anoAtual: anoAtualData,
      aumentoTotal: final ? final.aliquota - cargaAtualAliq : 0,
      aumentoTotalFormatado: final ? (final.delta >= 0 ? '+' : '') + formatarPercentual(final.delta) : '',
    }

    calculado.value = true
  }

  function resetar() {
    calculado.value = false
    resultado.value = null
  }

  // Dados formatados para o gráfico ApexCharts
  const chartOptions = computed(() => {
    if (!resultado.value) return {}
    const serie = resultado.value.serie
    return {
      chart: {
        type: 'bar',
        toolbar: { show: false },
        fontFamily: 'Roboto, sans-serif',
      },
      plotOptions: {
        bar: {
          borderRadius: 4,
          distributed: true,
          dataLabels: { position: 'top' },
        },
      },
      dataLabels: {
        enabled: true,
        formatter: (val) => val.toFixed(1) + '%',
        offsetY: -20,
        style: { fontSize: '11px', colors: ['#333'] },
      },
      colors: serie.map((s) => {
        if (s.ano === ANO_ATUAL) return '#1565C0'
        if (s.aumenta) return '#E53935'
        return '#43A047'
      }),
      xaxis: {
        categories: serie.map((s) => s.ano.toString()),
        labels: { style: { fontSize: '12px' } },
      },
      yaxis: {
        min: 0,
        max: 32,
        labels: {
          formatter: (val) => val.toFixed(0) + '%',
        },
      },
      legend: { show: false },
      tooltip: {
        y: {
          formatter: (val, { dataPointIndex }) => {
            const item = serie[dataPointIndex]
            return `${item.aliquotaFormatada} = ${item.impostoFormatado}/ano`
          },
        },
      },
    }
  })

  const chartSeries = computed(() => {
    if (!resultado.value) return []
    return [
      {
        name: 'Carga Tributária',
        data: resultado.value.serie.map((s) => parseFloat((s.aliquota * 100).toFixed(2))),
      },
    ]
  })

  return {
    params,
    resultado,
    calculado,
    cargaAtual,
    calcular,
    resetar,
    chartOptions,
    chartSeries,
    formatarMoeda,
    formatarPercentual,
  }
}
