"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const dotenv_1 = __importDefault(require("dotenv"));
const bcrypt_1 = __importDefault(require("bcrypt"));
const user_1 = require("../models/user");
const Task_1 = require("../models/Task");
dotenv_1.default.config();
const MONGO = process.env.MONGO_URI || 'mongodb://localhost:27017/taskflow';
async function seed() {
    await mongoose_1.default.connect(MONGO);
    console.log('Connected to mongo for seeding...');
    await user_1.User.deleteMany({});
    await Task_1.Task.deleteMany({});
    const pwd = await bcrypt_1.default.hash('password123', 10);
    const admin = await user_1.User.create({
        name: 'Admin User',
        email: 'admin@example.com',
        password: pwd,
        role: 'Admin'
    });
    const emp = await user_1.User.create({
        name: 'John Doe',
        email: 'john@example.com',
        password: pwd,
        role: 'Employee',
        department: 'Engineering'
    });
    await Task_1.Task.create({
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
