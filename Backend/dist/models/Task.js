"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Task = void 0;
const mongoose_1 = require("mongoose");
const taskSchema = new mongoose_1.Schema({
    title: { type: String, required: true },
    description: { type: String },
    priority: { type: String, enum: ['High', 'Medium', 'Low'], default: 'Medium' },
    status: { type: String, enum: ['Pending', 'In Progress', 'Completed'], default: 'Pending' },
    assignedTo: { type: mongoose_1.Schema.Types.ObjectId, ref: 'User' },
    projectName: { type: String },
    deadline: { type: Date },
    notes: [{ type: String }]
}, { timestamps: true });
exports.Task = (0, mongoose_1.model)('Task', taskSchema);
