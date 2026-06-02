<template>
  <v-container class="py-6">
    <div class="d-flex justify-space-between align-center mb-4">
      <h1 class="text-h5 font-weight-bold">Painel Administrativo</h1>

      <div class="d-flex gap-2">
        <v-btn color="primary" :to="{ name: 'admin-animal-new' }">
          <v-icon start>mdi-plus</v-icon>
          Cadastrar animal
        </v-btn>
        <v-btn variant="text" @click="handleLogout">Sair</v-btn>
      </div>
    </div>

    <div v-if="store.loading" class="d-flex justify-center py-12">
      <v-progress-circular indeterminate color="primary" />
    </div>

    <EmptyState
      v-else-if="store.animals.length === 0"
      message="Nenhum animal cadastrado ainda."
    />

    <v-data-table
      v-else
      :headers="headers"
      :items="store.animals"
      item-value="_id"
      class="elevation-1"
    >
      <template #item.type="{ item }">
        {{ typeLabel(item.type) }}
      </template>

      <template #item.status="{ item }">
        {{ statusLabel(item.status) }}
      </template>

      <template #item.actions="{ item }">
        <v-btn
          icon
          size="small"
          variant="text"
          :to="{ name: 'admin-animal-edit', params: { id: item._id } }"
        >
          <v-icon>mdi-pencil</v-icon>
        </v-btn>

        <v-btn
          icon
          size="small"
          variant="text"
          color="error"
          @click="confirmDelete(item)"
        >
          <v-icon>mdi-delete</v-icon>
        </v-btn>
      </template>
    </v-data-table>

    <v-dialog v-model="deleteDialog" max-width="400">
      <v-card>
        <v-card-title>Confirmar remoção</v-card-title>
        <v-card-text>
          Tem certeza que deseja remover <strong>{{ animalToDelete?.name }}</strong>? Esta ação é permanente.
        </v-card-text>
        <v-card-actions>
          <v-spacer />
          <v-btn variant="text" @click="deleteDialog = false">Cancelar</v-btn>
          <v-btn color="error" :loading="deleting" @click="executeDelete">Remover</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <v-snackbar v-model="snackbar" color="success" :timeout="3000">
      {{ snackbarMessage }}
    </v-snackbar>
  </v-container>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import EmptyState from '../../components/common/EmptyState.vue';
import { useAdminAuthStore } from '../../stores/adminAuthStore';
import { useAdminAnimalStore } from '../../stores/adminAnimalStore';
import type { AdoptableAnimalAdmin } from '../../types/admin.types';
import { AnimalStatus, AnimalType } from '../../types/animal.types';

const store = useAdminAnimalStore();
const authStore = useAdminAuthStore();
const router = useRouter();

const deleteDialog = ref(false);
const animalToDelete = ref<AdoptableAnimalAdmin | null>(null);
const deleting = ref(false);
const snackbar = ref(false);
const snackbarMessage = ref('');

const headers = [
  { title: 'Nome', key: 'name' },
  { title: 'Tipo', key: 'type' },
  { title: 'Cidade', key: 'city' },
  { title: 'Estado', key: 'state' },
  { title: 'Status', key: 'status' },
  { title: 'Ações', key: 'actions', sortable: false },
];

function typeLabel(type: AnimalType): string {
  return type === AnimalType.dog ? 'Cachorro' : 'Gato';
}

function statusLabel(status: AnimalStatus): string {
  return status === AnimalStatus.available ? 'Disponível' : 'Adotado';
}

function confirmDelete(animal: AdoptableAnimalAdmin): void {
  animalToDelete.value = animal;
  deleteDialog.value = true;
}

async function executeDelete(): Promise<void> {
  if (!animalToDelete.value) return;

  deleting.value = true;
  try {
    await store.deleteAnimal(animalToDelete.value._id);
    deleteDialog.value = false;
    snackbarMessage.value = 'Animal removido com sucesso.';
    snackbar.value = true;
  } finally {
    deleting.value = false;
    animalToDelete.value = null;
  }
}

async function handleLogout(): Promise<void> {
  await authStore.logout();
  await router.push({ name: 'admin-login' });
}

onMounted(async () => {
  document.title = 'Painel Administrativo | CatDog';
  await store.loadAnimals();
});
</script>
