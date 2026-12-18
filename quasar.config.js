import { defineConfig } from '#q-app/wrappers'

export default defineConfig((/* ctx */) => {
  return {
    boot: ['supabase', 'apexcharts'],

    css: ['app.scss'],

    extras: [
      'roboto-font',
      'material-icons',
      'fontawesome-v6',
    ],

    build: {
      target: {
        browser: ['es2022'],
        node: 'node20',
      },
      vueRouterMode: 'history',
      vitePlugins: [],
    },

    devServer: {
      open: true,
    },

    framework: {
      config: {
        brand: {
          primary: '#1565C0',
          secondary: '#26A69A',
          accent: '#FF6F00',
          dark: '#1D1D1D',
          positive: '#21BA45',
          negative: '#C10015',
          info: '#31CCEC',
          warning: '#F2C037',
        },
        notify: { position: 'top-right', timeout: 3000 },
      },
      plugins: ['Notify', 'Dialog', 'Loading', 'LocalStorage'],
    },

    animations: ['fadeIn', 'fadeOut', 'slideInRight', 'slideInUp'],

    ssr: { pwa: false, prodPort: 3000, middlewares: ['render'] },
    pwa: { workboxMode: 'GenerateSW' },
    electron: { inspectPort: 5858, bundler: 'packager' },
  }
})
