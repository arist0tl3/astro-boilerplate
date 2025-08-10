import mongoose, { Schema, model } from 'mongoose';

export interface IEmail {
  _id: string;
  email: string;
  createdAt: Date;
}

const EmailSchema = new Schema<IEmail>(
  {
    email: { type: String, required: true, unique: true, index: true },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);

const Email = mongoose.models.Email || model<IEmail>('Email', EmailSchema);

export default Email;


