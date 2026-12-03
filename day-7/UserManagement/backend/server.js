import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import userRoutes from './routes/UserRoute.js';
import cors from 'cors';
import logger from './middlewares/logger.js';
import bcryptDemo from './routes/bcryptDemo.js';
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(logger);
app.get('/', (_request, response) => {
    response.json({
        message: 'User API is running',
        endpoints: ['/api/user', '/api/users'],
    });
});
app.use(['/api/user', '/api/users'], userRoutes);

async function startServer() {
    const mongoUrl = process.env.MONGODB_URL;
    if (!mongoUrl) {
        throw new Error('MONGODB_URL environment variable is required');
    }

    await mongoose.connect(mongoUrl);
    console.log('Connected to MongoDB');

    app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
    });
}

startServer().catch((error) => {
    console.error('Failed to start server:', error);
    process.exitCode = 1;
});
app.use(bcrypt-demo);
