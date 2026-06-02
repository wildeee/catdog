import { defineStore } from 'pinia';
import { ref } from 'vue';
import { checkSession, login as authLogin, logout as authLogout } from '../services/admin-auth.service';

export const useAdminAuthStore = defineStore('adminAuth', () => {
  const isAuthenticated = ref(false);
  const loading = ref(false);
  const error = ref<string | null>(null);

  async function init(): Promise<void> {
    isAuthenticated.value = await checkSession();
  }

  async function login(username: string, password: string): Promise<void> {
    loading.value = true;
    error.value = null;

    try {
      await authLogin(username, password);
      isAuthenticated.value = true;
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Erro ao autenticar.';
      isAuthenticated.value = false;
    } finally {
      loading.value = false;
    }
  }

  async function logout(): Promise<void> {
    await authLogout();
    isAuthenticated.value = false;
  }

  return {
    isAuthenticated,
    loading,
    error,
    init,
    login,
    logout,
  };
});
