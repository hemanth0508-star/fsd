import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import cors from 'cors';
import session from 'express-session';
import mongoose from 'mongoose';
import MongoStore from 'connect-mongo';
import authRoutes from './routes/authRoutes.js';

const app = express();
const PORT = 5000;

const MONGODB_URI = process.env.MONGODB_URI || '';
const SESSION_SECRET = process.env.SESSION_SECRET || 'fallback-session-secret-key-12345';

app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true,
}));

app.use(express.json());

const isDefaultUri = !MONGODB_URI || 
                     MONGODB_URI.includes('cluster0.abcde.mongodb.net') || 
                     MONGODB_URI.includes('your_mongodb_atlas_connection_string');

if (isDefaultUri) {
  console.warn('\n========================================================================');
  console.warn('⚠️  WARNING: MONGODB_URI is not configured in your backend/.env file!');
  console.warn('👉 Please update backend/.env with your actual MongoDB Atlas URI.');
  console.warn('   Format: mongodb+srv://<username>:<db_password>@cluster.xxxx.mongodb.net/dbname');
  console.warn('========================================================================\n');
} else {
  mongoose.connect(MONGODB_URI)
    .then(() => console.log('✅ Connected to MongoDB Atlas database successfully!'))
    .catch(err => {
      console.error('❌ MongoDB Atlas connection error:');
      console.error(err.message);
    });
}

const sessionConfig = {
  name: 'connect.sid',
  secret: SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    maxAge: 1000 * 60 * 60 * 2,
    httpOnly: true,
    secure: false,
    sameSite: 'lax',
  }
};

if (!isDefaultUri) {
  sessionConfig.store = MongoStore.create({
    mongoUrl: MONGODB_URI,
    collectionName: 'sessions',
    ttl: 60 * 60 * 2
  });
  console.log('📦 MongoStore configured: Login sessions will persist in MongoDB.');
} else {
  console.warn('⚠️  Using default memory store for sessions (sessions will clear on server restart).');
}

app.use(session(sessionConfig));

app.use('/api', authRoutes);

app.listen(PORT, () => {
  console.log(`MVC Backend server is running on http://localhost:${PORT}`);
});

export default app;
