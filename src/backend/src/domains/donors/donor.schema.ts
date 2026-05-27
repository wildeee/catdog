import mongoose, { Document, Schema } from 'mongoose';

export interface Donor {
  _id: mongoose.Types.ObjectId;
  name: string;
  city: string;
}

export type DonorDocument = Donor & Document;

const DonorSchema = new Schema<DonorDocument>(
  {
    name: { type: String, required: true, trim: true },
    city: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

export const DonorModel = mongoose.model<DonorDocument>('Donor', DonorSchema);
