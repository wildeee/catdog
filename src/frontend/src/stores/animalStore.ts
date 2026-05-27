import { defineStore } from 'pinia';
import { ref } from 'vue';
import {
  fetchAnimalById,
  fetchAnimals,
  fetchStatesCities,
} from '../services/animal.service';
import type { AdoptableAnimal, AnimalFilters, StateCities } from '../types/animal.types';

export const useAnimalStore = defineStore('animal', () => {
  const animals = ref<AdoptableAnimal[]>([]);
  const selectedAnimal = ref<AdoptableAnimal | null>(null);
  const statesCities = ref<StateCities[]>([]);
  const loading = ref(false);
  const error = ref<string | null>(null);

  async function loadAnimals(filters: AnimalFilters): Promise<void> {
    loading.value = true;
    error.value = null;

    try {
      animals.value = await fetchAnimals(filters);
    } catch {
      error.value = 'Erro ao carregar os animais. Tente novamente mais tarde.';
    } finally {
      loading.value = false;
    }
  }

  async function loadStatesCities(): Promise<void> {
    try {
      statesCities.value = await fetchStatesCities();
    } catch {
      error.value = 'Erro ao carregar estados e cidades.';
    }
  }

  async function getAnimalById(id: string): Promise<void> {
    loading.value = true;
    error.value = null;
    selectedAnimal.value = null;

    try {
      selectedAnimal.value = await fetchAnimalById(id);
    } catch {
      error.value = 'Animal não encontrado.';
    } finally {
      loading.value = false;
    }
  }

  return {
    animals,
    selectedAnimal,
    statesCities,
    loading,
    error,
    loadAnimals,
    loadStatesCities,
    getAnimalById,
  };
});
