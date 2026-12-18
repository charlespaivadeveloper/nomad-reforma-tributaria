/* eslint-env node */
module.exports = {
  root: true,
  extends: ['plugin:vue/vue3-essential'],
  plugins: ['vue'],
  env: {
    browser: true,
    es2021: true,
    node: true,
  },
  parserOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module',
  },
  rules: {
    'vue/multi-word-component-names': 'off',
  },
}
