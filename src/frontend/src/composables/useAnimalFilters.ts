import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import type { AnimalFilters } from '../types/animal.types';
import { AnimalType } from '../types/animal.types';

type FilterKey = keyof AnimalFilters;

function parseType(value: unknown): AnimalType | undefined {
  if (value === AnimalType.dog || value === AnimalType.cat) {
    return value as AnimalType;
  }
  return undefined;
}

export function useAnimalFilters() {
  const route = useRoute();
  const router = useRouter();

  const filters = computed<AnimalFilters>(() => ({
    state: (route.query.state as string) || undefined,
    city: (route.query.city as string) || undefined,
    type: parseType(route.query.type),
  }));

  async function updateFilter(key: FilterKey, value: string | undefined): Promise<void> {
    const newQuery: Record<string, string | undefined> = {
      state: route.query.state as string | undefined,
      city: route.query.city as string | undefined,
      type: route.query.type as string | undefined,
    };

    newQuery[key] = value;

    if (key === 'state') {
      newQuery['city'] = undefined;
    }

    const cleanedQuery = Object.fromEntries(
      Object.entries(newQuery).filter(([, v]) => v !== undefined && v !== '')
    ) as Record<string, string>;

    await router.push({ query: cleanedQuery });
  }

  async function clearFilters(): Promise<void> {
    await router.push({ query: {} });
  }

  const hasActiveFilters = computed(
    () =>
      !!filters.value.state ||
      !!filters.value.city ||
      !!filters.value.type
  );

  return { filters, updateFilter, clearFilters, hasActiveFilters };
}
