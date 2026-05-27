import '../donors/donor.schema';
import {
  AdoptableAnimal,
  AdoptableAnimalModel,
  AnimalStatus,
  AnimalType,
} from './animal.schema';

export interface AnimalFilters {
  state?: string;
  city?: string;
  type?: AnimalType;
}

export interface StateCities {
  state: string;
  cities: string[];
}

const DONOR_PUBLIC_FIELDS = 'name city';

const BASE_AVAILABLE_MATCH = {
  status: AnimalStatus.available,
  'photos.0': { $exists: true },
};

export async function findAvailable(
  filters: AnimalFilters
): Promise<AdoptableAnimal[]> {
  const query: Record<string, unknown> = { ...BASE_AVAILABLE_MATCH };

  if (filters.state) {
    query['state'] = filters.state;
  }
  if (filters.city) {
    query['city'] = filters.city;
  }
  if (filters.type) {
    query['type'] = filters.type;
  }

  return AdoptableAnimalModel.find(query)
    .populate('donor', DONOR_PUBLIC_FIELDS)
    .lean<AdoptableAnimal[]>();
}

export async function findById(
  id: string
): Promise<AdoptableAnimal | null> {
  return AdoptableAnimalModel.findById(id)
    .populate('donor', DONOR_PUBLIC_FIELDS)
    .lean<AdoptableAnimal>();
}

export async function findAvailableStatesCities(): Promise<StateCities[]> {
  const result = await AdoptableAnimalModel.aggregate<StateCities>([
    { $match: BASE_AVAILABLE_MATCH },
    {
      $group: {
        _id: '$state',
        cities: { $addToSet: '$city' },
      },
    },
    { $sort: { _id: 1 } },
    {
      $project: {
        _id: 0,
        state: '$_id',
        cities: { $sortArray: { input: '$cities', sortBy: 1 } },
      },
    },
  ]);

  return result;
}
