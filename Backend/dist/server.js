"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const mongoose_1 = __importDefault(require("mongoose"));
const auth_routes_1 = __importDefault(require("./routes/auth.routes"));
const tasks_routes_1 = __importDefault(require("./routes/tasks.routes"));
const users_routes_1 = __importDefault(require("./routes/users.routes"));
dotenv_1.default.config();
const app = (0, express_1.default)();
const PORT = process.env.PORT || 4000;
const MONGO = process.env.MONGO_URI || 'mongodb://localhost:27017/taskflow';
const CORS_ORIGIN = process.env.CORS_ORIGIN || 'http://localhost:5173';
app.use((0, cors_1.default)({ origin: CORS_ORIGIN, credentials: true }));
app.use(express_1.default.json());
app.get('/api/health', (_req, res) => res.json({ ok: true, time: new Date() }));
app.use('/api/auth', auth_routes_1.default);
app.use('/api/tasks', tasks_routes_1.default);
app.use('/api/users', users_routes_1.default);
const MAX_RETRIES = 5;
let retryCount = 0;
const connectWithRetry = () => {
    console.log('🔌 Attempting to connect to MongoDB Atlas...');
    mongoose_1.default.connect(MONGO, {
        serverSelectionTimeoutMS: 5000,
        socketTimeoutMS: 30000,
    })
        .then(() => {
        console.log('✅ Successfully connected to MongoDB Atlas');
        // Start the server only after successful database connection
        app.listen(PORT, () => {
            console.log(`🚀 Server running on http://localhost:${PORT}`);
            console.log(`🌐 CORS configured for: ${CORS_ORIGIN}`);
        });
    })
        .catch(err => {
        retryCount++;
        const retryDelay = 5000; // 5 seconds
        if (retryCount < MAX_RETRIES) {
            console.error(`❌ MongoDB Atlas connection error (Attempt ${retryCount}/${MAX_RETRIES}):`, err.message);
            console.log(`⏳ Retrying in ${retryDelay / 1000} seconds...`);
            setTimeout(connectWithRetry, retryDelay);
        }
        else {
            console.error('❌ Max retries reached. Could not connect to MongoDB Atlas');
            console.error('Please check your MongoDB Atlas connection string and network settings');
            process.exit(1);
        }
    });
};
// Handle MongoDB connection events
mongoose_1.default.connection.on('connected', () => {
    console.log('📊 MongoDB connection established');
});
mongoose_1.default.connection.on('error', (err) => {
    console.error('❌ MongoDB connection error:', err);
});
mongoose_1.default.connection.on('disconnected', () => {
    console.log('ℹ️  MongoDB disconnected');
    // Optionally attempt to reconnect
    if (retryCount < MAX_RETRIES) {
        console.log('Attempting to reconnect to MongoDB...');
        connectWithRetry();
    }
});
// Initial connection
connectWithRetry();
