"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const user_controller_1 = require("../controllers/user.controller");
const auth_1 = require("../middlewares/auth");
const router = (0, express_1.Router)();
router.get('/', auth_1.requireAuth, auth_1.requireAdmin, user_controller_1.listUsers);
router.get('/:id', auth_1.requireAuth, user_controller_1.getUser);
exports.default = router;
