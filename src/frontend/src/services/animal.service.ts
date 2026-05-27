import type { AdoptableAnimal, AnimalFilters, StateCities } from '../types/animal.types';

const BASE_URL = (import.meta.env.VITE_API_URL as string | undefined) ?? 'http://localhost:3000';

function buildQueryString(filters: AnimalFilters): string {
  const params = new URLSearchParams();

  if (filters.state) {
    params.set('state', filters.state);
  }
  if (filters.city) {
    params.set('city', filters.city);
  }
  if (filters.type) {
    params.set('type', filters.type);
  }

  const queryString = params.toString();
  return queryString ? `?${queryString}` : '';
}

export async function fetchAnimals(filters: AnimalFilters): Promise<AdoptableAnimal[]> {
  const query = buildQueryString(filters);
  const response = await fetch(`${BASE_URL}/api/animals${query}`);

  if (!response.ok) {
    throw new Error(`Failed to fetch animals: ${response.status}`);
  }

  return response.json() as Promise<AdoptableAnimal[]>;
}

export async function fetchAnimalById(id: string): Promise<AdoptableAnimal> {
  const response = await fetch(`${BASE_URL}/api/animals/${id}`);

  if (!response.ok) {
    throw new Error(`Animal not found: ${response.status}`);
  }

  return response.json() as Promise<AdoptableAnimal>;
}

export async function fetchStatesCities(): Promise<StateCities[]> {
  const response = await fetch(`${BASE_URL}/api/animals/states-cities`);

  if (!response.ok) {
    throw new Error(`Failed to fetch states and cities: ${response.status}`);
  }

  return response.json() as Promise<StateCities[]>;
}
