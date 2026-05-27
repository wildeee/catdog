import mongoose, { Document, Schema } from 'mongoose';
import { Donor } from '../donors/donor.schema';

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

export interface AdoptableAnimal {
  _id: mongoose.Types.ObjectId;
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
  donor: mongoose.Types.ObjectId | Donor;
  slug: string;
}

export type AdoptableAnimalDocument = AdoptableAnimal & Document;

const PhotoSchema = new Schema<Photo>(
  {
    url: { type: String, required: true },
    order: { type: Number, required: true },
  },
  { _id: false }
);

const AdoptableAnimalSchema = new Schema<AdoptableAnimalDocument>(
  {
    name: { type: String, required: true, trim: true },
    type: { type: String, enum: Object.values(AnimalType), required: true },
    status: {
      type: String,
      enum: Object.values(AnimalStatus),
      required: true,
      default: AnimalStatus.available,
    },
    sex: { type: String, enum: Object.values(AnimalSex), required: true },
    size: { type: String, enum: Object.values(AnimalSize), required: true },
    age: { type: Number, required: true, min: 0 },
    city: { type: String, required: true, trim: true },
    state: {
      type: String,
      required: true,
      trim: true,
      uppercase: true,
      minlength: 2,
      maxlength: 2,
    },
    description: { type: String, trim: true },
    photos: {
      type: [PhotoSchema],
      required: true,
      validate: {
        validator: (photos: Photo[]) => photos.length >= 1,
        message: 'An animal must have at least one photo.',
      },
    },
    donor: { type: Schema.Types.ObjectId, ref: 'Donor', required: true },
    slug: { type: String, required: true, unique: true, trim: true },
  },
  { timestamps: true }
);

export const AdoptableAnimalModel = mongoose.model<AdoptableAnimalDocument>(
  'AdoptableAnimal',
  AdoptableAnimalSchema
);
