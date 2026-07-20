import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import cors from 'cors';
import session from 'express-session';
import FileStoreFactory from 'session-file-store';
import authRoutes from './routes/authRoutes.js';

const app = express();
const PORT = 5000;

const SESSION_SECRET = process.env.SESSION_SECRET || 'fallback-session-secret-key-12345';
const FileStore = FileStoreFactory(session);

app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true,
}));

app.use(express.json());

const sessionConfig = {
  name: 'connect.sid',
  secret: SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  store: new FileStore({
    path: './sessions',
    ttl: 3600 * 2 // 2 hours session Time-To-Live
  }),
  cookie: {
    maxAge: 1000 * 60 * 60 * 2,
    httpOnly: true,
    secure: false,
    sameSite: 'lax',
  }
};

app.use(session(sessionConfig));

app.use('/api', authRoutes);

app.listen(PORT, () => {
  console.log(`Local MVC Backend server is running on http://localhost:${PORT}`);
});

export default app;
