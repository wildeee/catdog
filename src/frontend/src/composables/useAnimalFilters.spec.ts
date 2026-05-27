import { describe, expect, it, vi, beforeEach } from 'vitest';
import { AnimalType } from '../types/animal.types';

const mockPush = vi.fn();
let mockRouteQuery: Record<string, string> = {};

vi.mock('vue-router', () => ({
  useRoute: () => ({
    get query() {
      return mockRouteQuery;
    },
  }),
  useRouter: () => ({
    push: mockPush,
  }),
}));

// Import after mocks are set up
const { useAnimalFilters } = await import('./useAnimalFilters');

describe('useAnimalFilters', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockRouteQuery = {};
  });

  it('reads filters from the route query on initialization', () => {
    mockRouteQuery = { state: 'PR', city: 'Londrina', type: AnimalType.dog };

    const { filters } = useAnimalFilters();

    expect(filters.value.state).toBe('PR');
    expect(filters.value.city).toBe('Londrina');
    expect(filters.value.type).toBe(AnimalType.dog);
  });

  it('returns undefined for missing filters', () => {
    mockRouteQuery = {};

    const { filters } = useAnimalFilters();

    expect(filters.value.state).toBeUndefined();
    expect(filters.value.city).toBeUndefined();
    expect(filters.value.type).toBeUndefined();
  });

  it('pushes correct query to router when updateFilter is called with state', async () => {
    mockRouteQuery = {};

    const { updateFilter } = useAnimalFilters();
    await updateFilter('state', 'PR');

    expect(mockPush).toHaveBeenCalledWith({ query: { state: 'PR' } });
  });

  it('resets city when state changes', async () => {
    mockRouteQuery = { state: 'SP', city: 'Campinas' };

    const { updateFilter } = useAnimalFilters();
    await updateFilter('state', 'PR');

    expect(mockPush).toHaveBeenCalledWith({ query: { state: 'PR' } });
    const callArg = mockPush.mock.calls[0][0] as { query: Record<string, string> };
    expect(callArg.query['city']).toBeUndefined();
  });

  it('does not reset city when a non-state filter changes', async () => {
    mockRouteQuery = { state: 'PR', city: 'Curitiba' };

    const { updateFilter } = useAnimalFilters();
    await updateFilter('type', AnimalType.dog);

    expect(mockPush).toHaveBeenCalledWith({
      query: { state: 'PR', city: 'Curitiba', type: AnimalType.dog },
    });
  });

  it('clears all filters when clearFilters is called', async () => {
    mockRouteQuery = { state: 'PR', city: 'Curitiba', type: AnimalType.dog };

    const { clearFilters } = useAnimalFilters();
    await clearFilters();

    expect(mockPush).toHaveBeenCalledWith({ query: {} });
  });

  it('reports hasActiveFilters as false when no filters are set', () => {
    mockRouteQuery = {};

    const { hasActiveFilters } = useAnimalFilters();

    expect(hasActiveFilters.value).toBe(false);
  });

  it('reports hasActiveFilters as true when at least one filter is set', () => {
    mockRouteQuery = { state: 'PR' };

    const { hasActiveFilters } = useAnimalFilters();

    expect(hasActiveFilters.value).toBe(true);
  });

  it('ignores invalid type values from query', () => {
    mockRouteQuery = { type: 'bird' };

    const { filters } = useAnimalFilters();

    expect(filters.value.type).toBeUndefined();
  });
});
