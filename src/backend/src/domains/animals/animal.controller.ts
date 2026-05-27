import { NextFunction, Request, Response, Router } from 'express';
import { NotFoundException } from '../../shared/errors';
import {
  getAnimalById,
  getAvailableStatesCities,
  listAvailableAnimals,
} from './animal.service';
import { AnimalType } from './animal.schema';

const router = Router();

// IMPORTANT: /states-cities must be registered BEFORE /:id to avoid Express
// treating "states-cities" as an :id param value.
router.get('/states-cities', async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const statesCities = await getAvailableStatesCities();
    res.json(statesCities);
  } catch (error) {
    next(error);
  }
});

router.get('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { state, city, type } = req.query as {
      state?: string;
      city?: string;
      type?: string;
    };

    const typeFilter =
      type === AnimalType.dog || type === AnimalType.cat
        ? (type as AnimalType)
        : undefined;

    const animals = await listAvailableAnimals({
      state,
      city,
      type: typeFilter,
    });

    res.json(animals);
  } catch (error) {
    next(error);
  }
});

router.get('/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const animal = await getAnimalById(req.params.id);
    res.json(animal);
  } catch (error) {
    if (error instanceof NotFoundException) {
      res.status(404).json({ message: error.message });
      return;
    }
    next(error);
  }
});

export default router;
