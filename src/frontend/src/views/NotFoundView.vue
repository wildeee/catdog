<template>
  <v-container class="py-12 text-center">
    <v-icon size="80" color="grey-lighten-1" class="mb-4">mdi-alert-circle-outline</v-icon>
    <h1 class="text-h4 font-weight-bold mb-2">Página não encontrada</h1>
    <p class="text-body-1 text-grey-darken-1 mb-6">
      A página que você procura não existe ou foi removida.
    </p>
    <v-btn color="primary" :to="'/animals'">Voltar para a listagem</v-btn>
  </v-container>
</template>

<script setup lang="ts">
// NotFoundView — 404 fallback page
</script>
