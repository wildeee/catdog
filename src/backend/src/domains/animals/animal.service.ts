import { NotFoundException } from '../../shared/errors';
import {
  AnimalFilters,
  StateCities,
  findAvailable,
  findAvailableStatesCities,
  findById,
} from './animal.repository';
import { AdoptableAnimal } from './animal.schema';

export async function listAvailableAnimals(
  filters: AnimalFilters
): Promise<AdoptableAnimal[]> {
  return findAvailable(filters);
}

export async function getAnimalById(id: string): Promise<AdoptableAnimal> {
  const animal = await findById(id);

  if (!animal) {
    throw new NotFoundException('Animal não encontrado.');
  }

  return animal;
}

export async function getAvailableStatesCities(): Promise<StateCities[]> {
  return findAvailableStatesCities();
}
