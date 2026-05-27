<template>
  <RouterLink :to="`/animals/${animal._id}`" class="animal-card-link">
    <v-card class="animal-card h-100" elevation="2" rounded="lg">
      <v-img
        :src="animal.photos[0].url"
        :alt="`${animal.name} - ${typeLabel}`"
        height="200"
        cover
      />
      <v-card-title class="animal-card__name text-truncate">
        {{ animal.name }}
      </v-card-title>
      <v-card-subtitle class="pb-0">{{ typeLabel }} • {{ sexLabel }}</v-card-subtitle>
      <v-card-text class="pt-1">
        <div class="text-body-2 text-grey-darken-1">
          <v-icon size="14" class="mr-1">mdi-map-marker</v-icon>
          {{ animal.city }}, {{ animal.state }}
        </div>
        <div class="text-body-2 text-grey-darken-1 mt-1">
          <v-icon size="14" class="mr-1">mdi-cake-variant</v-icon>
          {{ ageLabel }}
        </div>
      </v-card-text>
    </v-card>
  </RouterLink>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { RouterLink } from 'vue-router';
import type { AdoptableAnimal } from '../../types/animal.types';
import { AnimalSex, AnimalType } from '../../types/animal.types';

const props = defineProps<{
  animal: AdoptableAnimal;
}>();

const typeLabel = computed(() =>
  props.animal.type === AnimalType.dog ? 'Cão' : 'Gato'
);

const sexLabel = computed(() =>
  props.animal.sex === AnimalSex.male ? 'Macho' : 'Fêmea'
);

const ageLabel = computed(() => {
  const { age } = props.animal;
  if (age < 12) {
    return age === 1 ? '1 mês' : `${age} meses`;
  }
  const years = Math.floor(age / 12);
  return years === 1 ? '1 ano' : `${years} anos`;
});
</script>

<style scoped>
.animal-card-link {
  text-decoration: none;
  color: inherit;
  display: block;
  height: 100%;
}

.animal-card__name {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>
