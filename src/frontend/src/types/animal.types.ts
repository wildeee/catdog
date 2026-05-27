export enum AnimalType {
  dog = 'dog',
  cat = 'cat',
}

export enum AnimalStatus {
  available = 'available',
  adopted = 'adopted',
}

export enum AnimalSex {
  male = 'male',
  female = 'female',
}

export enum AnimalSize {
  small = 'small',
  medium = 'medium',
  large = 'large',
}

export interface Photo {
  url: string;
  order: number;
}

export interface DonorPublic {
  name: string;
  city: string;
}

export interface AdoptableAnimal {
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
  donor: DonorPublic;
  slug: string;
}

export interface StateCities {
  state: string;
  cities: string[];
}

export interface AnimalFilters {
  state?: string;
  city?: string;
  type?: AnimalType;
}
