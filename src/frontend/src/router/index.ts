import { createRouter, createWebHistory } from 'vue-router';
import { useAdminAuthStore } from '../stores/adminAuthStore';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/animals',
    },
    {
      path: '/animals',
      name: 'animal-list',
      component: () => import('../views/AnimalListView.vue'),
    },
    {
      path: '/animals/:id',
      name: 'animal-detail',
      component: () => import('../views/AnimalDetailView.vue'),
    },
    {
      path: '/admin/login',
      name: 'admin-login',
      component: () => import('../views/admin/AdminLoginView.vue'),
      meta: { requiresAuth: false },
    },
    {
      path: '/admin',
      name: 'admin-list',
      component: () => import('../views/admin/AdminListView.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/admin/animals/new',
      name: 'admin-animal-new',
      component: () => import('../views/admin/AdminAnimalFormView.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/admin/animals/:id/edit',
      name: 'admin-animal-edit',
      component: () => import('../views/admin/AdminAnimalFormView.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('../views/NotFoundView.vue'),
      meta: { requiresAuth: false },
    },
  ],
});

router.beforeEach(async (to) => {
  const adminAuthStore = useAdminAuthStore();

  if (!adminAuthStore.isAuthenticated) {
    await adminAuthStore.init();
  }

  if (to.meta.requiresAuth && !adminAuthStore.isAuthenticated) {
    return { name: 'admin-login' };
  }

  if (to.name === 'admin-login' && adminAuthStore.isAuthenticated) {
    return { name: 'admin-list' };
  }
});

export default router;
