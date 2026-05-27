import cors from 'cors';
import express from 'express';
import animalRouter from './domains/animals/animal.controller';
import { connectDatabase } from './shared/db';

const app = express();
const PORT = process.env.PORT ?? '3000';
const MONGODB_URI =
  process.env.MONGODB_URI ?? 'mongodb://localhost:27017/catdog';

app.use(cors());
app.use(express.json());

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
