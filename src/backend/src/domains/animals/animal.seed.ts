import mongoose from 'mongoose';
import { DonorModel } from '../donors/donor.schema';
import {
  AdoptableAnimalModel,
  AnimalSex,
  AnimalSize,
  AnimalStatus,
  AnimalType,
  Photo,
} from './animal.schema';

const MONGODB_URI =
  process.env.MONGODB_URI ?? 'mongodb://localhost:27017/catdog';

interface SeedDonor {
  name: string;
  city: string;
  state: string;
}

interface SeedAnimal {
  name: string;
  type: AnimalType;
  sex: AnimalSex;
  size: AnimalSize;
  age: number;
  city: string;
  state: string;
  description: string;
  photos: Photo[];
  slug: string;
  donorKey: string;
}

const donors: SeedDonor[] = [
  { name: 'Ana Paula Silva', city: 'Curitiba', state: 'PR' },
  { name: 'Carlos Mendes', city: 'Londrina', state: 'PR' },
  { name: 'Fernanda Oliveira', city: 'Maringá', state: 'PR' },
  { name: 'João Santos', city: 'São Paulo', state: 'SP' },
  { name: 'Mariana Costa', city: 'Campinas', state: 'SP' },
  { name: 'Roberto Lima', city: 'Santos', state: 'SP' },
  { name: 'Patrícia Rocha', city: 'Belo Horizonte', state: 'MG' },
  { name: 'Lucas Almeida', city: 'Uberlândia', state: 'MG' },
  { name: 'Beatriz Ferreira', city: 'Montes Claros', state: 'MG' },
];

function dogPhotos(id: number): Photo[] {
  return [
    { url: `https://placedog.net/400/300?id=${id}`, order: 0 },
    { url: `https://placedog.net/400/300?id=${id + 1}`, order: 1 },
    { url: `https://placedog.net/400/300?id=${id + 2}`, order: 2 },
  ];
}

function catPhotos(id: number): Photo[] {
  return [
    { url: `https://loremflickr.com/400/300/cat?lock=${id}`, order: 0 },
    { url: `https://loremflickr.com/400/300/cat?lock=${id + 1}`, order: 1 },
  ];
}

const animals: SeedAnimal[] = [
  // Paraná — dogs
  {
    name: 'Rex',
    type: AnimalType.dog,
    sex: AnimalSex.male,
    size: AnimalSize.large,
    age: 24,
    city: 'Curitiba',
    state: 'PR',
    description: 'Labrador dócil e brincalhão, adora crianças.',
    photos: dogPhotos(1),
    slug: 'rex-curitiba-pr',
    donorKey: 'Ana Paula Silva-Curitiba',
  },
  {
    name: 'Mel',
    type: AnimalType.dog,
    sex: AnimalSex.female,
    size: AnimalSize.small,
    age: 8,
    city: 'Curitiba',
    state: 'PR',
    description: 'Filhote de shih-tzu, muito carinhosa.',
    photos: dogPhotos(4),
    slug: 'mel-curitiba-pr',
    donorKey: 'Ana Paula Silva-Curitiba',
  },
  {
    name: 'Thor',
    type: AnimalType.dog,
    sex: AnimalSex.male,
    size: AnimalSize.large,
    age: 36,
    city: 'Londrina',
    state: 'PR',
    description: 'Golden Retriever, calmo e bem treinado.',
    photos: dogPhotos(7),
    slug: 'thor-londrina-pr',
    donorKey: 'Carlos Mendes-Londrina',
  },
  {
    name: 'Bolinha',
    type: AnimalType.dog,
    sex: AnimalSex.male,
    size: AnimalSize.small,
    age: 5,
    city: 'Londrina',
    state: 'PR',
    description: 'Vira-lata caramelo, muito esperto.',
    photos: dogPhotos(10),
    slug: 'bolinha-londrina-pr',
    donorKey: 'Carlos Mendes-Londrina',
  },
  {
    name: 'Nina',
    type: AnimalType.dog,
    sex: AnimalSex.female,
    size: AnimalSize.medium,
    age: 18,
    city: 'Maringá',
    state: 'PR',
    description: 'Beagle adorável, gosta de passear.',
    photos: dogPhotos(13),
    slug: 'nina-maringa-pr',
    donorKey: 'Fernanda Oliveira-Maringá',
  },
  {
    name: 'Pipoca',
    type: AnimalType.dog,
    sex: AnimalSex.female,
    size: AnimalSize.small,
    age: 3,
    city: 'Maringá',
    state: 'PR',
    description: 'Filhote misturada, muito ativa e curiosa.',
    photos: dogPhotos(16),
    slug: 'pipoca-maringa-pr',
    donorKey: 'Fernanda Oliveira-Maringá',
  },
  // Paraná — cats
  {
    name: 'Mimi',
    type: AnimalType.cat,
    sex: AnimalSex.female,
    size: AnimalSize.small,
    age: 12,
    city: 'Curitiba',
    state: 'PR',
    description: 'Gatinha tranquila, ideal para apartamento.',
    photos: catPhotos(50),
    slug: 'mimi-curitiba-pr',
    donorKey: 'Ana Paula Silva-Curitiba',
  },
  {
    name: 'Simba',
    type: AnimalType.cat,
    sex: AnimalSex.male,
    size: AnimalSize.medium,
    age: 24,
    city: 'Londrina',
    state: 'PR',
    description: 'Gato laranja e brincalhão.',
    photos: catPhotos(52),
    slug: 'simba-londrina-pr',
    donorKey: 'Carlos Mendes-Londrina',
  },
  // São Paulo — dogs
  {
    name: 'Bob',
    type: AnimalType.dog,
    sex: AnimalSex.male,
    size: AnimalSize.medium,
    age: 14,
    city: 'São Paulo',
    state: 'SP',
    description: 'Poodle castrado, muito tranquilo.',
    photos: dogPhotos(19),
    slug: 'bob-sao-paulo-sp',
    donorKey: 'João Santos-São Paulo',
  },
  {
    name: 'Luna',
    type: AnimalType.dog,
    sex: AnimalSex.female,
    size: AnimalSize.large,
    age: 30,
    city: 'São Paulo',
    state: 'SP',
    description: 'Labrador preta, muito inteligente.',
    photos: dogPhotos(22),
    slug: 'luna-sao-paulo-sp',
    donorKey: 'João Santos-São Paulo',
  },
  {
    name: 'Buddy',
    type: AnimalType.dog,
    sex: AnimalSex.male,
    size: AnimalSize.medium,
    age: 9,
    city: 'Campinas',
    state: 'SP',
    description: 'Filhote de vira-lata, muito energético.',
    photos: dogPhotos(25),
    slug: 'buddy-campinas-sp',
    donorKey: 'Mariana Costa-Campinas',
  },
  {
    name: 'Chloe',
    type: AnimalType.dog,
    sex: AnimalSex.female,
    size: AnimalSize.small,
    age: 20,
    city: 'Campinas',
    state: 'SP',
    description: 'Dachshund miniatura, muito dócil.',
    photos: dogPhotos(28),
    slug: 'chloe-campinas-sp',
    donorKey: 'Mariana Costa-Campinas',
  },
  {
    name: 'Duque',
    type: AnimalType.dog,
    sex: AnimalSex.male,
    size: AnimalSize.large,
    age: 48,
    city: 'Santos',
    state: 'SP',
    description: 'Rottweiler manso, precisa de espaço.',
    photos: dogPhotos(31),
    slug: 'duque-santos-sp',
    donorKey: 'Roberto Lima-Santos',
  },
  // São Paulo — cats
  {
    name: 'Fifi',
    type: AnimalType.cat,
    sex: AnimalSex.female,
    size: AnimalSize.small,
    age: 6,
    city: 'São Paulo',
    state: 'SP',
    description: 'Gatinha filhote, muito brincalhona.',
    photos: catPhotos(54),
    slug: 'fifi-sao-paulo-sp',
    donorKey: 'João Santos-São Paulo',
  },
  {
    name: 'Garfield',
    type: AnimalType.cat,
    sex: AnimalSex.male,
    size: AnimalSize.large,
    age: 36,
    city: 'Campinas',
    state: 'SP',
    description: 'Gato gordo e preguiçoso, adora colo.',
    photos: catPhotos(56),
    slug: 'garfield-campinas-sp',
    donorKey: 'Mariana Costa-Campinas',
  },
  {
    name: 'Nala',
    type: AnimalType.cat,
    sex: AnimalSex.female,
    size: AnimalSize.small,
    age: 18,
    city: 'Santos',
    state: 'SP',
    description: 'Gata siamesa, elegante e tranquila.',
    photos: catPhotos(58),
    slug: 'nala-santos-sp',
    donorKey: 'Roberto Lima-Santos',
  },
  // Minas Gerais — dogs
  {
    name: 'Max',
    type: AnimalType.dog,
    sex: AnimalSex.male,
    size: AnimalSize.large,
    age: 12,
    city: 'Belo Horizonte',
    state: 'MG',
    description: 'Husky siberiano, lindíssimo e brincalhão.',
    photos: dogPhotos(34),
    slug: 'max-belo-horizonte-mg',
    donorKey: 'Patrícia Rocha-Belo Horizonte',
  },
  {
    name: 'Bianca',
    type: AnimalType.dog,
    sex: AnimalSex.female,
    size: AnimalSize.medium,
    age: 22,
    city: 'Belo Horizonte',
    state: 'MG',
    description: 'Border Collie inteligente, precisa de exercício.',
    photos: dogPhotos(37),
    slug: 'bianca-belo-horizonte-mg',
    donorKey: 'Patrícia Rocha-Belo Horizonte',
  },
  {
    name: 'Fred',
    type: AnimalType.dog,
    sex: AnimalSex.male,
    size: AnimalSize.small,
    age: 7,
    city: 'Uberlândia',
    state: 'MG',
    description: 'Chihuahua corajoso, gosta de colo.',
    photos: dogPhotos(40),
    slug: 'fred-uberlandia-mg',
    donorKey: 'Lucas Almeida-Uberlândia',
  },
  {
    name: 'Lola',
    type: AnimalType.dog,
    sex: AnimalSex.female,
    size: AnimalSize.medium,
    age: 15,
    city: 'Uberlândia',
    state: 'MG',
    description: 'Boxer castrada, muito carinhosa com crianças.',
    photos: dogPhotos(43),
    slug: 'lola-uberlandia-mg',
    donorKey: 'Lucas Almeida-Uberlândia',
  },
  {
    name: 'Tobias',
    type: AnimalType.dog,
    sex: AnimalSex.male,
    size: AnimalSize.large,
    age: 40,
    city: 'Montes Claros',
    state: 'MG',
    description: 'Dálmata elegante, bem treinado.',
    photos: dogPhotos(46),
    slug: 'tobias-montes-claros-mg',
    donorKey: 'Beatriz Ferreira-Montes Claros',
  },
  // Minas Gerais — cats
  {
    name: 'Cleópatra',
    type: AnimalType.cat,
    sex: AnimalSex.female,
    size: AnimalSize.small,
    age: 14,
    city: 'Belo Horizonte',
    state: 'MG',
    description: 'Gata persa, muito calma e elegante.',
    photos: catPhotos(60),
    slug: 'cleopatra-belo-horizonte-mg',
    donorKey: 'Patrícia Rocha-Belo Horizonte',
  },
  {
    name: 'Oliver',
    type: AnimalType.cat,
    sex: AnimalSex.male,
    size: AnimalSize.medium,
    age: 30,
    city: 'Montes Claros',
    state: 'MG',
    description: 'Gato malhado, muito curioso e independente.',
    photos: catPhotos(62),
    slug: 'oliver-montes-claros-mg',
    donorKey: 'Beatriz Ferreira-Montes Claros',
  },
  {
    name: 'Misty',
    type: AnimalType.cat,
    sex: AnimalSex.female,
    size: AnimalSize.small,
    age: 4,
    city: 'Uberlândia',
    state: 'MG',
    description: 'Filhote de gato branco, muito ativa.',
    photos: catPhotos(64),
    slug: 'misty-uberlandia-mg',
    donorKey: 'Lucas Almeida-Uberlândia',
  },
];

async function seed(): Promise<void> {
  await mongoose.connect(MONGODB_URI);
  console.log('Connected to MongoDB.');

  const donorIdMap = new Map<string, mongoose.Types.ObjectId>();

  for (const donor of donors) {
    const doc = await DonorModel.findOneAndUpdate(
      { name: donor.name, city: donor.city },
      { name: donor.name, city: donor.city },
      { upsert: true, new: true }
    );
    donorIdMap.set(`${donor.name}-${donor.city}`, doc._id as mongoose.Types.ObjectId);
  }

  console.log(`Upserted ${donors.length} donors.`);

  for (const animal of animals) {
    const donorId = donorIdMap.get(animal.donorKey);

    if (!donorId) {
      console.warn(`Donor not found for key: ${animal.donorKey}`);
      continue;
    }

    const { donorKey, ...animalData } = animal;
    void donorKey;

    await AdoptableAnimalModel.findOneAndUpdate(
      { slug: animalData.slug },
      {
        ...animalData,
        status: AnimalStatus.available,
        donor: donorId,
      },
      { upsert: true, new: true }
    );
  }

  console.log(`Upserted ${animals.length} animals.`);
  await mongoose.disconnect();
  console.log('Seed completed successfully.');
}

seed().catch((error: unknown) => {
  console.error('Seed failed:', error);
  process.exit(1);
});
