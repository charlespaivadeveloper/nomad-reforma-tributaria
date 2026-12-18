<template>
  <q-layout view="hHh lpr fFf">
    <q-header elevated class="bg-primary">
      <q-toolbar>
        <q-btn flat dense round icon="balance" aria-label="Menu" @click="toggleDrawer" class="lt-md" />

        <q-toolbar-title>
          <router-link to="/" class="text-white text-weight-bold" style="text-decoration: none">
            <q-icon name="account_balance" size="sm" class="q-mr-xs" />
            NomadReforma
          </router-link>
        </q-toolbar-title>

        <div class="gt-sm row items-center q-gutter-sm">
          <q-btn flat dense label="Início" to="/" />
          <q-btn flat dense label="Simulador" to="/simulador" />
          <q-btn
            unelevated
            color="accent"
            label="Acesso Gratuito"
            to="/simulador"
            class="q-ml-sm"
          />
        </div>
      </q-toolbar>
    </q-header>

    <q-drawer v-model="drawer" bordered>
      <q-list>
        <q-item clickable v-ripple to="/" exact>
          <q-item-section avatar><q-icon name="home" /></q-item-section>
          <q-item-section>Início</q-item-section>
        </q-item>
        <q-item clickable v-ripple to="/simulador">
          <q-item-section avatar><q-icon name="calculate" /></q-item-section>
          <q-item-section>Simulador</q-item-section>
        </q-item>
      </q-list>
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>

    <q-footer class="bg-grey-9 text-grey-4 q-py-md">
      <div class="row justify-center q-col-gutter-md q-px-md">
        <div class="col-12 col-md-4 text-center text-md-left">
          <div class="text-weight-bold text-white q-mb-xs">NomadReforma</div>
          <div class="text-caption">
            Ferramenta de simulação tributária.<br />
            Não substitui consultoria jurídica ou contábil.
          </div>
        </div>
        <div class="col-12 col-md-4 text-center">
          <div class="text-caption text-grey-5">
            Baseado na LC 214/2025 e PEC 45/2019<br />
            Período de transição: 2026–2034
          </div>
        </div>
        <div class="col-12 col-md-4 text-center text-md-right">
          <div class="text-caption">
            © {{ new Date().getFullYear() }} NomadReforma
          </div>
        </div>
      </div>
    </q-footer>
  </q-layout>
</template>

<script setup>
import { ref } from 'vue'
const drawer = ref(false)
const toggleDrawer = () => { drawer.value = !drawer.value }
</script>
