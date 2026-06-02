import { NotFoundException, ValidationException } from '../../../shared/errors';
import { AdoptableAnimal } from '../../animals/animal.schema';
import * as repository from './admin-animal.repository';
import { CreateAnimalInput, UpdateAnimalInput } from './admin-animal.types';

export async function listAllAnimals(): Promise<AdoptableAnimal[]> {
  return repository.findAll();
}

export async function createAnimal(input: CreateAnimalInput): Promise<AdoptableAnimal> {
  if (!input.photos || input.photos.length < 1) {
    throw new ValidationException('Adicione ao menos uma foto para continuar.');
  }
  return repository.create(input);
}

export async function updateAnimal(id: string, input: UpdateAnimalInput): Promise<AdoptableAnimal> {
  if (input.photos !== undefined && input.photos.length < 1) {
    throw new ValidationException('O animal deve ter ao menos uma foto.');
  }

  const animal = await repository.update(id, input);

  if (!animal) {
    throw new NotFoundException('Animal não encontrado.');
  }

  return animal;
}

export async function deleteAnimal(id: string): Promise<void> {
  const animal = await repository.remove(id);

  if (!animal) {
    throw new NotFoundException('Animal não encontrado.');
  }
}
