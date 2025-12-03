import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcrypt';
import { User } from '../models/user';
import { Task } from '../models/Task';
dotenv.config();

const MONGO = process.env.MONGO_URI || 'mongodb://localhost:27017/taskflow';

async function seed() {
  await mongoose.connect(MONGO);
  console.log('Connected to mongo for seeding...');
  await User.deleteMany({});
  await Task.deleteMany({});

  const pwd = await bcrypt.hash('password123', 10);

  const admin = await User.create({
    name: 'Admin User',
    email: 'admin@example.com',
    password: pwd,
    role: 'Admin'
  });

  const emp = await User.create({
    name: 'John Doe',
    email: 'john@example.com',
    password: pwd,
    role: 'Employee',
    department: 'Engineering'
  });

  await Task.create({
    title: 'Initial task for John',
    description: 'Set up your environment and connect to backend',
    priority: 'High',
    status: 'Pending',
    assignedTo: emp._id,
    projectName: 'Onboarding',
    deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
  });

  console.log('Seeding completed. Created admin and employee.');
  process.exit(0);
}

seed().catch(err => { console.error(err); process.exit(1); });
