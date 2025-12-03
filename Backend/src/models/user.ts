import { Schema, model, Document } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  role: 'Admin' | 'Employee';
  department?: string;
  avatar?: string;
}

const userSchema = new Schema<IUser>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['Admin','Employee'], default: 'Employee' },
    department: { type: String },
    avatar: { type: String }
  },
  { timestamps: true }
);

export const User = model<IUser>('User', userSchema);
