import cors from 'cors';
import express from 'express';
import path from 'path';
import animalRouter from './domains/animals/animal.controller';
import adminAuthRouter from './domains/admin/auth/admin-auth.controller';
import adminAnimalRouter from './domains/admin/animals/admin-animal.controller';
import adminPhotoRouter from './domains/admin/photos/photo-upload.controller';
import { connectDatabase } from './shared/db';
import { createSessionMiddleware } from './shared/session';

const app = express();
const PORT = process.env.PORT ?? '3000';
const MONGODB_URI =
  process.env.MONGODB_URI ?? 'mongodb://localhost:27017/catdog';

app.use(cors({ credentials: true, origin: true }));
app.use(express.json());
app.use(createSessionMiddleware());

app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

app.use('/api/admin/auth', adminAuthRouter);
app.use('/api/admin/animals', adminAnimalRouter);
app.use('/api/admin/photos', adminPhotoRouter);
app.use('/api/animals', animalRouter);

connectDatabase(MONGODB_URI)
  .then(() => {
    app.listen(Number(PORT), () => {
      console.log(`CatDog backend running on port ${PORT}`);
    });
  })
  .catch((error: unknown) => {
    console.error('Failed to connect to MongoDB:', error);
    process.exit(1);
  });

export { app };
