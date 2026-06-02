import { AnimalSex, AnimalSize, AnimalStatus, AnimalType, Photo } from './animal.types';

export type { Photo };

export interface DonorAdmin {
  name: string;
  city: string;
  phone: string;
}

export interface AdoptableAnimalAdmin {
  _id: string;
  name: string;
  type: AnimalType;
  status: AnimalStatus;
  sex: AnimalSex;
  size: AnimalSize;
  age: number;
  city: string;
  state: string;
  description?: string;
  photos: Photo[];
  donor: DonorAdmin;
  slug: string;
}

export interface CreateAnimalPayload {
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

export interface UpdateAnimalPayload extends Partial<Omit<CreateAnimalPayload, 'photos'>> {
  photos?: Photo[];
}
