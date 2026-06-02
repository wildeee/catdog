import { AnimalSex, AnimalSize, AnimalType, Photo } from '../../animals/animal.schema';

export interface CreateAnimalInput {
  name: string;
  type: AnimalType;
  sex: AnimalSex;
  size: AnimalSize;
  age: number;
  city: string;
  state: string;
  description?: string;
  photos: Photo[];
  donorName: string;
  donorCity: string;
  donorPhone: string;
}

export interface UpdateAnimalInput extends Partial<Omit<CreateAnimalInput, 'photos'>> {
  photos?: Photo[];
}
