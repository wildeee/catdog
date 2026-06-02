import { defineStore } from 'pinia';
import { ref } from 'vue';
import {
  createAnimal as apiCreate,
  deleteAnimal as apiDelete,
  fetchAllAnimals,
  updateAnimal as apiUpdate,
} from '../services/admin-animal.service';
import type { AdoptableAnimalAdmin, CreateAnimalPayload, UpdateAnimalPayload } from '../types/admin.types';

export const useAdminAnimalStore = defineStore('adminAnimal', () => {
  const animals = ref<AdoptableAnimalAdmin[]>([]);
  const loading = ref(false);
  const error = ref<string | null>(null);

  async function loadAnimals(): Promise<void> {
    loading.value = true;
    error.value = null;

    try {
      animals.value = await fetchAllAnimals();
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Erro ao carregar animais.';
    } finally {
      loading.value = false;
    }
  }

  async function createAnimal(payload: CreateAnimalPayload): Promise<AdoptableAnimalAdmin> {
    const animal = await apiCreate(payload);
    animals.value.push(animal);
    return animal;
  }

  async function updateAnimal(id: string, payload: UpdateAnimalPayload): Promise<AdoptableAnimalAdmin> {
    const updated = await apiUpdate(id, payload);
    const index = animals.value.findIndex((a) => a._id === id);
    if (index !== -1) {
      animals.value[index] = updated;
    }
    return updated;
  }

  async function deleteAnimal(id: string): Promise<void> {
    await apiDelete(id);
    animals.value = animals.value.filter((a) => a._id !== id);
  }

  return {
    animals,
    loading,
    error,
    loadAnimals,
    createAnimal,
    updateAnimal,
    deleteAnimal,
  };
});
