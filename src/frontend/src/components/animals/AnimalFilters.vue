<template>
  <v-card class="animal-filters mb-4" variant="outlined" rounded="lg">
    <v-card-text>
      <v-row dense>
        <v-col cols="12" sm="4">
          <v-select
            :model-value="filters.state"
            :items="stateOptions"
            label="Estado"
            clearable
            hide-details
            @update:model-value="onStateChange"
          />
        </v-col>
        <v-col cols="12" sm="4">
          <v-select
            :model-value="filters.city"
            :items="cityOptions"
            label="Cidade"
            clearable
            :disabled="!filters.state"
            hide-details
            @update:model-value="(v: string | null) => updateFilter('city', v ?? undefined)"
          />
        </v-col>
        <v-col cols="12" sm="4">
          <v-select
            :model-value="filters.type"
            :items="typeOptions"
            label="Tipo"
            clearable
            hide-details
            @update:model-value="(v: string | null) => updateFilter('type', v ?? undefined)"
          />
        </v-col>
      </v-row>
      <div class="mt-3 d-flex justify-end">
        <v-btn
          v-if="hasActiveFilters"
          variant="text"
          color="primary"
          size="small"
          @click="clearFilters"
        >
          Limpar filtros
        </v-btn>
      </div>
    </v-card-text>
  </v-card>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import type { StateCities } from '../../types/animal.types';
import { AnimalType } from '../../types/animal.types';
import { useAnimalFilters } from '../../composables/useAnimalFilters';

const props = defineProps<{
  statesCities: StateCities[];
}>();

const { filters, updateFilter, clearFilters, hasActiveFilters } = useAnimalFilters();

const stateOptions = computed(() =>
  props.statesCities.map((sc) => sc.state).sort()
);

const cityOptions = computed(() => {
  if (!filters.value.state) return [];
  const found = props.statesCities.find((sc) => sc.state === filters.value.state);
  return found ? found.cities : [];
});

const typeOptions = [
  { title: 'Cão', value: AnimalType.dog },
  { title: 'Gato', value: AnimalType.cat },
];

function onStateChange(value: string | null): void {
  updateFilter('state', value ?? undefined);
}
</script>
