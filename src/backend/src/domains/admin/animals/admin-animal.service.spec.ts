import mongoose from 'mongoose';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { NotFoundException, ValidationException } from '../../../shared/errors';
import {
  AdoptableAnimal,
  AnimalSex,
  AnimalSize,
  AnimalStatus,
  AnimalType,
} from '../../animals/animal.schema';
import * as repository from './admin-animal.repository';
import {
  createAnimal,
  deleteAnimal,
  listAllAnimals,
  updateAnimal,
} from './admin-animal.service';

vi.mock('./admin-animal.repository');

const makeAnimal = (overrides: Partial<AdoptableAnimal> = {}): AdoptableAnimal => ({
  _id: new mongoose.Types.ObjectId(),
  name: 'Rex',
  type: AnimalType.dog,
  status: AnimalStatus.available,
  sex: AnimalSex.male,
  size: AnimalSize.large,
  age: 2,
  city: 'Curitiba',
  state: 'PR',
  photos: [{ url: '/uploads/photo.jpg', order: 0 }],
  donor: {
    _id: new mongoose.Types.ObjectId(),
    name: 'João',
    city: 'Curitiba',
    phone: '(41) 99999-0000',
  } as unknown as mongoose.Types.ObjectId,
  slug: 'rex-curitiba-pr-123',
  ...overrides,
});

const makeInput = () => ({
  name: 'Rex',
  type: AnimalType.dog,
  sex: AnimalSex.male,
  size: AnimalSize.large,
  age: 2,
  city: 'Curitiba',
  state: 'PR',
  photos: [{ url: '/uploads/photo.jpg', order: 0 }],
  donorName: 'João',
  donorCity: 'Curitiba',
  donorPhone: '(41) 99999-0000',
});

describe('listAllAnimals', () => {
  beforeEach(() => { vi.clearAllMocks(); });

  it('delegates to repository without filters', async () => {
    const animals = [makeAnimal(), makeAnimal({ name: 'Mimi', type: AnimalType.cat })];
    vi.mocked(repository.findAll).mockResolvedValue(animals);

    const result = await listAllAnimals();

    expect(result).toEqual(animals);
    expect(repository.findAll).toHaveBeenCalledOnce();
  });
});

describe('createAnimal', () => {
  beforeEach(() => { vi.clearAllMocks(); });

  it('throws ValidationException when photos array is empty', async () => {
    await expect(createAnimal({ ...makeInput(), photos: [] }))
      .rejects.toThrow(ValidationException);

    await expect(createAnimal({ ...makeInput(), photos: [] }))
      .rejects.toThrow('Adicione ao menos uma foto para continuar.');
  });

  it('calls repository.create and returns the animal when valid', async () => {
    const animal = makeAnimal();
    vi.mocked(repository.create).mockResolvedValue(animal);

    const result = await createAnimal(makeInput());

    expect(result).toEqual(animal);
    expect(repository.create).toHaveBeenCalledWith(makeInput());
  });
});

describe('updateAnimal', () => {
  beforeEach(() => { vi.clearAllMocks(); });

  it('throws ValidationException when photos array is empty', async () => {
    await expect(updateAnimal('some-id', { photos: [] }))
      .rejects.toThrow(ValidationException);
  });

  it('throws NotFoundException when animal is not found', async () => {
    vi.mocked(repository.update).mockResolvedValue(null);

    await expect(updateAnimal('nonexistent-id', { name: 'New Name' }))
      .rejects.toThrow(NotFoundException);
  });

  it('calls repository.update and returns the animal when valid', async () => {
    const animal = makeAnimal({ name: 'Updated Rex' });
    vi.mocked(repository.update).mockResolvedValue(animal);

    const result = await updateAnimal(animal._id.toString(), { name: 'Updated Rex' });

    expect(result).toEqual(animal);
    expect(repository.update).toHaveBeenCalledWith(animal._id.toString(), { name: 'Updated Rex' });
  });
});

describe('deleteAnimal', () => {
  beforeEach(() => { vi.clearAllMocks(); });

  it('throws NotFoundException when repository returns null', async () => {
    vi.mocked(repository.remove).mockResolvedValue(null);

    await expect(deleteAnimal('nonexistent-id'))
      .rejects.toThrow(NotFoundException);
  });

  it('calls repository.remove without error when animal exists', async () => {
    const animal = makeAnimal();
    vi.mocked(repository.remove).mockResolvedValue(animal);

    await expect(deleteAnimal(animal._id.toString())).resolves.toBeUndefined();
    expect(repository.remove).toHaveBeenCalledWith(animal._id.toString());
  });
});
