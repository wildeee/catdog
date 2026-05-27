import { beforeEach, describe, expect, it, vi } from 'vitest';
import { NotFoundException } from '../../shared/errors';
import * as repository from './animal.repository';
import {
  getAnimalById,
  getAvailableStatesCities,
  listAvailableAnimals,
} from './animal.service';
import {
  AdoptableAnimal,
  AnimalSex,
  AnimalSize,
  AnimalStatus,
  AnimalType,
} from './animal.schema';
import mongoose from 'mongoose';

vi.mock('./animal.repository');

const makeAnimal = (overrides: Partial<AdoptableAnimal> = {}): AdoptableAnimal => ({
  _id: new mongoose.Types.ObjectId(),
  name: 'Rex',
  type: AnimalType.dog,
  status: AnimalStatus.available,
  sex: AnimalSex.male,
  size: AnimalSize.large,
  age: 24,
  city: 'Curitiba',
  state: 'PR',
  photos: [{ url: 'https://placedog.net/400/300?id=1', order: 0 }],
  donor: new mongoose.Types.ObjectId(),
  slug: 'rex-curitiba-pr',
  ...overrides,
});

describe('listAvailableAnimals', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns all available animals when no filters are provided', async () => {
    const animals = [makeAnimal(), makeAnimal({ name: 'Mimi', type: AnimalType.cat })];
    vi.mocked(repository.findAvailable).mockResolvedValue(animals);

    const result = await listAvailableAnimals({});

    expect(result).toEqual(animals);
    expect(repository.findAvailable).toHaveBeenCalledWith({});
  });

  it('returns only dogs when type=dog filter is provided', async () => {
    const dogs = [makeAnimal({ name: 'Rex' }), makeAnimal({ name: 'Bob' })];
    vi.mocked(repository.findAvailable).mockResolvedValue(dogs);

    const result = await listAvailableAnimals({ type: AnimalType.dog });

    expect(result).toEqual(dogs);
    expect(repository.findAvailable).toHaveBeenCalledWith({ type: AnimalType.dog });
  });

  it('passes all provided filters to the repository', async () => {
    vi.mocked(repository.findAvailable).mockResolvedValue([]);

    await listAvailableAnimals({ state: 'PR', city: 'Londrina', type: AnimalType.dog });

    expect(repository.findAvailable).toHaveBeenCalledWith({
      state: 'PR',
      city: 'Londrina',
      type: AnimalType.dog,
    });
  });

  it('returns an empty array when no animals match filters', async () => {
    vi.mocked(repository.findAvailable).mockResolvedValue([]);

    const result = await listAvailableAnimals({ state: 'XX' });

    expect(result).toEqual([]);
  });
});

describe('getAnimalById', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns the animal when a valid ID is provided', async () => {
    const animal = makeAnimal();
    vi.mocked(repository.findById).mockResolvedValue(animal);

    const result = await getAnimalById(animal._id.toString());

    expect(result).toEqual(animal);
    expect(repository.findById).toHaveBeenCalledWith(animal._id.toString());
  });

  it('throws NotFoundException when the animal is not found', async () => {
    vi.mocked(repository.findById).mockResolvedValue(null);

    await expect(getAnimalById('nonexistent-id')).rejects.toThrow(NotFoundException);
  });

  it('throws NotFoundException with the correct message', async () => {
    vi.mocked(repository.findById).mockResolvedValue(null);

    await expect(getAnimalById('nonexistent-id')).rejects.toThrow(
      'Animal não encontrado.'
    );
  });
});

describe('getAvailableStatesCities', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns the list of states and their cities', async () => {
    const statesCities = [
      { state: 'MG', cities: ['Belo Horizonte', 'Uberlândia'] },
      { state: 'PR', cities: ['Curitiba', 'Londrina'] },
      { state: 'SP', cities: ['Campinas', 'São Paulo'] },
    ];
    vi.mocked(repository.findAvailableStatesCities).mockResolvedValue(statesCities);

    const result = await getAvailableStatesCities();

    expect(result).toEqual(statesCities);
  });
});
