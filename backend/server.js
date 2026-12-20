import { verifyEmailConnection } from './services/email.service.js';
import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import helmet from 'helmet';
import verificationRoutes from './routes/verification.routes.js';
import passwordResetRoutes from './routes/passwordReset.routes.js';

import authRoutes from './routes/auth.routes.js';
import connectDB from './config/db.js';

// Load environment variables
dotenv.config();

const app = express();

// 1. Security middleware
app.use(helmet());

// 2. CORS configuration
app.use(cors({
    origin: process.env.CLIENT_URL,
    credentials: true
}));

// 3. Body parsing middleware
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true }));

// 4. Cookie parsing middleware
app.use(cookieParser());

// 5. Health check
app.get('/api/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'UserHub API is running!'
    });
});

// 6. Authentication routes
app.use('/api/auth', authRoutes);
app.use('/api/auth', verificationRoutes);
app.use('/api/auth', passwordResetRoutes);

// 7. Handle unknown routes
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found'
    });
});

// 8. Centralised error handling
app.use((err, req, res, next) => {
    console.error('Server Error:', err);

    res.status(err.status || 500).json({
        success: false,
        message: err.status && err.status < 500
            ? err.message
            : 'Internal server error'
    });
});

// 9. Start server after database connection
const startServer = async () => {
    try {
        await connectDB();
        await verifyEmailConnection();

        const PORT = process.env.PORT || 5000;

        app.listen(PORT, () => {
            console.log(`UserHub server running on port ${PORT}`);
        });

    } catch (error) {
        console.error('Server startup failed:', error.message);
        process.exit(1);
    }
};

startServer();
