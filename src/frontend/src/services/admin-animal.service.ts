import type { AdoptableAnimalAdmin, CreateAnimalPayload, UpdateAnimalPayload } from '../types/admin.types';

const BASE_URL = (import.meta.env.VITE_API_URL as string | undefined) ?? 'http://localhost:3000';

async function throwIfNotOk(response: Response): Promise<void> {
  if (!response.ok) {
    const body = await response.json().catch(() => ({})) as { message?: string };
    throw new Error(body.message ?? `HTTP ${response.status}`);
  }
}

export async function fetchAllAnimals(): Promise<AdoptableAnimalAdmin[]> {
  const response = await fetch(`${BASE_URL}/api/admin/animals`, { credentials: 'include' });
  await throwIfNotOk(response);
  return response.json() as Promise<AdoptableAnimalAdmin[]>;
}

export async function createAnimal(payload: CreateAnimalPayload): Promise<AdoptableAnimalAdmin> {
  const response = await fetch(`${BASE_URL}/api/admin/animals`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(payload),
  });
  await throwIfNotOk(response);
  return response.json() as Promise<AdoptableAnimalAdmin>;
}

export async function updateAnimal(id: string, payload: UpdateAnimalPayload): Promise<AdoptableAnimalAdmin> {
  const response = await fetch(`${BASE_URL}/api/admin/animals/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(payload),
  });
  await throwIfNotOk(response);
  return response.json() as Promise<AdoptableAnimalAdmin>;
}

export async function deleteAnimal(id: string): Promise<void> {
  const response = await fetch(`${BASE_URL}/api/admin/animals/${id}`, {
    method: 'DELETE',
    credentials: 'include',
  });
  await throwIfNotOk(response);
}

export async function uploadPhoto(file: File): Promise<{ url: string }> {
  const formData = new FormData();
  formData.append('photo', file);

  const response = await fetch(`${BASE_URL}/api/admin/photos/upload`, {
    method: 'POST',
    credentials: 'include',
    body: formData,
  });
  await throwIfNotOk(response);
  return response.json() as Promise<{ url: string }>;
}
