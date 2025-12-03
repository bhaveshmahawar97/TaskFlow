import { Schema, model, Document } from 'mongoose';

export interface ITask extends Document {
  title: string;
  description?: string;
  priority: 'High'|'Medium'|'Low';
  status: 'Pending'|'In Progress'|'Completed';
  assignedTo?: any;
  projectName?: string;
  deadline?: Date;
  notes?: string[];
}

const taskSchema = new Schema<ITask>(
  {
    title: { type: String, required: true },
    description: { type: String },
    priority: { type: String, enum: ['High','Medium','Low'], default: 'Medium' },
    status: { type: String, enum: ['Pending','In Progress','Completed'], default: 'Pending' },
    assignedTo: { type: Schema.Types.ObjectId, ref: 'User' },
    projectName: { type: String },
    deadline: { type: Date },
    notes: [{ type: String }]
  },
  { timestamps: true }
);

export const Task = model<ITask>('Task', taskSchema);
