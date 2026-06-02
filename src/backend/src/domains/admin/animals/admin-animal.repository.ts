import '../../donors/donor.schema';
import { AdoptableAnimal, AdoptableAnimalModel, AnimalStatus } from '../../animals/animal.schema';
import { DonorModel } from '../../donors/donor.schema';
import { CreateAnimalInput, UpdateAnimalInput } from './admin-animal.types';

const DONOR_ADMIN_FIELDS = 'name city phone';

export async function findAll(): Promise<AdoptableAnimal[]> {
  return AdoptableAnimalModel.find()
    .populate('donor', DONOR_ADMIN_FIELDS)
    .lean<AdoptableAnimal[]>();
}

export async function create(input: CreateAnimalInput): Promise<AdoptableAnimal> {
  const donor = await DonorModel.findOneAndUpdate(
    { name: input.donorName, city: input.donorCity },
    { name: input.donorName, city: input.donorCity, phone: input.donorPhone },
    { upsert: true, new: true }
  );

  const slug = generateSlug(input.name, input.city, input.state);

  const animal = await AdoptableAnimalModel.create({
    name: input.name,
    type: input.type,
    sex: input.sex,
    size: input.size,
    age: input.age,
    city: input.city,
    state: input.state,
    description: input.description,
    photos: input.photos,
    donor: donor._id,
    status: AnimalStatus.available,
    slug,
  });

  return AdoptableAnimalModel.findById(animal._id)
    .populate('donor', DONOR_ADMIN_FIELDS)
    .lean<AdoptableAnimal>() as Promise<AdoptableAnimal>;
}

export async function update(id: string, input: UpdateAnimalInput): Promise<AdoptableAnimal | null> {
  return AdoptableAnimalModel.findByIdAndUpdate(id, input, { new: true, runValidators: true })
    .populate('donor', DONOR_ADMIN_FIELDS)
    .lean<AdoptableAnimal>();
}

export async function remove(id: string): Promise<AdoptableAnimal | null> {
  return AdoptableAnimalModel.findByIdAndDelete(id).lean<AdoptableAnimal>();
}

export function generateSlug(name: string, city: string, state: string): string {
  const raw = `${name}-${city}-${state}`;
  const slug = raw
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return `${slug}-${Date.now()}`;
}
