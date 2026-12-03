
import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';

import UserRoutes from './Routes/UserRoutes.js';

dotenv.config();

const app = express();
app.disable('x-powered-by');

const allowedOrigins = (process.env.CORS_ORIGINS || '')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

app.use(cors({ origin: allowedOrigins }));
app.use(express.json());

app.get('/', (req, res) => {
    res.send('User Management Backend Running!');
});

app.use('/api/users', UserRoutes);

try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected Successfully');
} catch (error) {
    console.log('MongoDB Error:', error.message);
}

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});


app.use(express.json());
const middleware = (req, res, next) => {

console.log("URL METHOD",req.url);
console.log("URL :",req.originalUrl);
next();
}
app.use(middleware);
app.use(logger);