<template>
  <v-container class="d-flex justify-center align-center" style="min-height: 80vh;">
    <v-card width="400" class="pa-4">
      <v-card-title class="text-h6 mb-2">Painel Administrativo</v-card-title>

      <v-card-text>
        <v-alert
          v-if="store.error"
          type="error"
          density="compact"
          class="mb-4"
        >
          {{ store.error }}
        </v-alert>

        <v-form ref="formRef" @submit.prevent="handleSubmit">
          <v-text-field
            v-model="username"
            label="Usuário"
            :rules="[required]"
            autocomplete="username"
            class="mb-2"
          />

          <v-text-field
            v-model="password"
            label="Senha"
            type="password"
            :rules="[required]"
            autocomplete="current-password"
            class="mb-4"
          />

          <v-btn
            type="submit"
            color="primary"
            block
            :loading="store.loading"
          >
            Entrar
          </v-btn>
        </v-form>
      </v-card-text>
    </v-card>
  </v-container>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAdminAuthStore } from '../../stores/adminAuthStore';

const store = useAdminAuthStore();
const router = useRouter();

const formRef = ref<{ validate(): Promise<{ valid: boolean }> } | null>(null);
const username = ref('');
const password = ref('');

const required = (v: string) => !!v || 'Campo obrigatório.';

async function handleSubmit(): Promise<void> {
  const result = await formRef.value?.validate();
  if (!result?.valid) return;

  await store.login(username.value, password.value);

  if (store.isAuthenticated) {
    await router.push({ name: 'admin-list' });
  }
}
</script>
