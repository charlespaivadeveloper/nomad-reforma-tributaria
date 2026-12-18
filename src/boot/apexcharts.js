import { boot } from '#q-app/wrappers'
import VueApexCharts from 'vue3-apexcharts'

export default boot(({ app }) => {
  app.component('apexchart', VueApexCharts)
})
