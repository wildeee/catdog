<template>
  <div class="d-flex flex-column align-center justify-center py-12 text-center">
    <v-icon size="64" color="grey-lighten-1" class="mb-4">mdi-paw-off</v-icon>
    <p class="text-body-1 text-grey-darken-1">{{ message }}</p>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  message: string;
}>();
</script>
