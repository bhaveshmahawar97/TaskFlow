"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getUser = exports.listUsers = void 0;
const user_1 = require("../models/user");
const listUsers = async (_req, res) => {
    try {
        const users = await user_1.User.find().select('-password');
        res.json(users);
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error fetching users' });
    }
};
exports.listUsers = listUsers;
const getUser = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await user_1.User.findById(id).select('-password');
        if (!user)
            return res.status(404).json({ message: 'User not found' });
        res.json(user);
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error' });
    }
};
exports.getUser = getUser;
