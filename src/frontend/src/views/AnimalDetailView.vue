<template>
  <v-container class="animal-detail-view py-6" max-width="900">
    <div v-if="store.loading" class="d-flex justify-center py-12">
      <v-progress-circular indeterminate color="primary" />
    </div>

    <EmptyState
      v-else-if="store.error"
      message="Animal não encontrado."
    />

    <template v-else-if="store.selectedAnimal">
      <v-btn
        variant="text"
        prepend-icon="mdi-arrow-left"
        class="mb-4 px-0"
        @click="router.push({ name: 'animal-list' })"
      >
        Voltar para listagem
      </v-btn>

      <PhotoCarousel :photos="store.selectedAnimal.photos" class="mb-6 rounded-lg overflow-hidden" />

      <v-row>
        <v-col cols="12" md="8">
          <h1 class="text-h4 font-weight-bold mb-2">
            {{ store.selectedAnimal.name }}
          </h1>

          <v-chip-group class="mb-4">
            <v-chip color="primary" variant="tonal">{{ typeLabel }}</v-chip>
            <v-chip color="secondary" variant="tonal">{{ sexLabel }}</v-chip>
            <v-chip color="info" variant="tonal">{{ ageLabel }}</v-chip>
            <v-chip color="success" variant="tonal">{{ sizeLabel }}</v-chip>
          </v-chip-group>

          <div class="d-flex align-center text-body-1 mb-2">
            <v-icon size="18" class="mr-1" color="grey-darken-1">mdi-map-marker</v-icon>
            {{ store.selectedAnimal.city }}, {{ store.selectedAnimal.state }}
          </div>

          <p
            v-if="store.selectedAnimal.description"
            class="text-body-1 mt-4"
          >
            {{ store.selectedAnimal.description }}
          </p>
        </v-col>

        <v-col cols="12" md="4">
          <v-card variant="outlined" rounded="lg" class="pa-4">
            <h2 class="text-subtitle-1 font-weight-bold mb-3">
              Informações do Doador
            </h2>
            <div class="d-flex align-center mb-2">
              <v-icon size="18" class="mr-2" color="grey-darken-1">mdi-account</v-icon>
              <span class="text-body-2">{{ store.selectedAnimal.donor.name }}</span>
            </div>
            <div class="d-flex align-center">
              <v-icon size="18" class="mr-2" color="grey-darken-1">mdi-map-marker</v-icon>
              <span class="text-body-2">{{ store.selectedAnimal.donor.city }}</span>
            </div>
          </v-card>
        </v-col>
      </v-row>
    </template>
  </v-container>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import PhotoCarousel from '../components/animals/PhotoCarousel.vue';
import EmptyState from '../components/common/EmptyState.vue';
import { useAnimalStore } from '../stores/animalStore';
import { AnimalSex, AnimalSize, AnimalType } from '../types/animal.types';

const store = useAnimalStore();
const route = useRoute();
const router = useRouter();

const typeLabel = computed(() => {
  if (!store.selectedAnimal) return '';
  return store.selectedAnimal.type === AnimalType.dog ? 'Cão' : 'Gato';
});

const sexLabel = computed(() => {
  if (!store.selectedAnimal) return '';
  return store.selectedAnimal.sex === AnimalSex.male ? 'Macho' : 'Fêmea';
});

const ageLabel = computed(() => {
  if (!store.selectedAnimal) return '';
  const { age } = store.selectedAnimal;
  if (age < 12) return age === 1 ? '1 mês' : `${age} meses`;
  const years = Math.floor(age / 12);
  return years === 1 ? '1 ano' : `${years} anos`;
});

const sizeLabel = computed(() => {
  if (!store.selectedAnimal) return '';
  const labels: Record<AnimalSize, string> = {
    [AnimalSize.small]: 'Pequeno',
    [AnimalSize.medium]: 'Médio',
    [AnimalSize.large]: 'Grande',
  };
  return labels[store.selectedAnimal.size];
});

onMounted(async () => {
  const id = route.params.id as string;
  await store.getAnimalById(id);

  if (store.selectedAnimal) {
    document.title = `${store.selectedAnimal.name} | CatDog`;
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute(
        'content',
        store.selectedAnimal.description ??
          `${store.selectedAnimal.name} está disponível para adoção em ${store.selectedAnimal.city}, ${store.selectedAnimal.state}.`
      );
    }
  }
});
</script>
