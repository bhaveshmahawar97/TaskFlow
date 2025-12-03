"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteTask = exports.updateTask = exports.getTask = exports.getTasks = exports.createTask = void 0;
const Task_1 = require("../models/Task");
const createTask = async (req, res) => {
    try {
        const payload = req.body;
        const task = await Task_1.Task.create(payload);
        res.status(201).json(task);
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error creating task' });
    }
};
exports.createTask = createTask;
const getTasks = async (_req, res) => {
    try {
        const tasks = await Task_1.Task.find().populate('assignedTo', 'name email role department');
        res.json(tasks);
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error fetching tasks' });
    }
};
exports.getTasks = getTasks;
const getTask = async (req, res) => {
    try {
        const { id } = req.params;
        const task = await Task_1.Task.findById(id).populate('assignedTo', 'name email role department');
        if (!task)
            return res.status(404).json({ message: 'Task not found' });
        res.json(task);
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error' });
    }
};
exports.getTask = getTask;
const updateTask = async (req, res) => {
    try {
        const { id } = req.params;
        const updated = await Task_1.Task.findByIdAndUpdate(id, req.body, { new: true });
        if (!updated)
            return res.status(404).json({ message: 'Task not found' });
        res.json(updated);
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error updating task' });
    }
};
exports.updateTask = updateTask;
const deleteTask = async (req, res) => {
    try {
        const { id } = req.params;
        await Task_1.Task.findByIdAndDelete(id);
        res.json({ message: 'Deleted' });
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error deleting' });
    }
};
exports.deleteTask = deleteTask;
