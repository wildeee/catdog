<template>
  <v-container class="animal-list-view py-6">
    <h1 class="text-h5 font-weight-bold mb-4">Animais para Adoção</h1>

    <AnimalFilters :states-cities="store.statesCities" />

    <div v-if="store.loading" class="d-flex justify-center py-12">
      <v-progress-circular indeterminate color="primary" />
    </div>

    <EmptyState
      v-else-if="store.animals.length === 0"
      :message="emptyStateMessage"
    />

    <v-row v-else>
      <v-col
        v-for="animal in store.animals"
        :key="animal._id"
        cols="12"
        sm="6"
        md="4"
        lg="3"
      >
        <AnimalCard :animal="animal" />
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import { computed, onMounted, watch } from 'vue';
import AnimalCard from '../components/animals/AnimalCard.vue';
import AnimalFilters from '../components/animals/AnimalFilters.vue';
import EmptyState from '../components/common/EmptyState.vue';
import { useAnimalFilters } from '../composables/useAnimalFilters';
import { useAnimalStore } from '../stores/animalStore';

const store = useAnimalStore();
const { filters, hasActiveFilters } = useAnimalFilters();

const emptyStateMessage = computed(() =>
  hasActiveFilters.value
    ? 'Nenhum animal encontrado com esses filtros.'
    : 'Nenhum animal disponível no momento. Volte em breve!'
);

onMounted(async () => {
  document.title = 'Animais para Adoção | CatDog';
  const metaDescription = document.querySelector('meta[name="description"]');
  if (metaDescription) {
    metaDescription.setAttribute(
      'content',
      'Encontre cães e gatos disponíveis para adoção perto de você.'
    );
  }

  await Promise.all([
    store.loadStatesCities(),
    store.loadAnimals(filters.value),
  ]);
});

watch(
  filters,
  async (newFilters) => {
    await store.loadAnimals(newFilters);
  },
  { deep: true }
);
</script>
