import mongoose, { Document, Schema } from 'mongoose';

export interface Donor {
  _id: mongoose.Types.ObjectId;
  name: string;
  city: string;
  phone?: string;
}

export interface DonorAdmin extends Donor {
  phone: string;
}

export type DonorDocument = Donor & Document;
export type DonorAdminDocument = DonorAdmin & Document;

const DonorSchema = new Schema<DonorDocument>(
  {
    name: { type: String, required: true, trim: true },
    city: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

export const DonorModel = mongoose.model<DonorDocument>('Donor', DonorSchema);
