import { NextFunction, Request, Response, Router } from 'express';
import { NotFoundException, ValidationException } from '../../../shared/errors';
import { requireAdminSession } from '../../../shared/middleware/require-admin-session';
import { createAnimal, deleteAnimal, listAllAnimals, updateAnimal } from './admin-animal.service';
import { CreateAnimalInput, UpdateAnimalInput } from './admin-animal.types';

const router = Router();

router.use(requireAdminSession);

router.get('/', async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const animals = await listAllAnimals();
    res.json(animals);
  } catch (error) {
    next(error);
  }
});

router.post('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const input = req.body as CreateAnimalInput;
    const animal = await createAnimal(input);
    res.status(201).json(animal);
  } catch (error) {
    if (error instanceof ValidationException) {
      res.status(422).json({ message: (error as Error).message });
      return;
    }
    next(error);
  }
});

router.put('/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const input = req.body as UpdateAnimalInput;
    const animal = await updateAnimal(req.params.id, input);
    res.json(animal);
  } catch (error) {
    if (error instanceof ValidationException) {
      res.status(422).json({ message: (error as Error).message });
      return;
    }
    if (error instanceof NotFoundException) {
      res.status(404).json({ message: (error as Error).message });
      return;
    }
    next(error);
  }
});

router.delete('/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    await deleteAnimal(req.params.id);
    res.status(204).send();
  } catch (error) {
    if (error instanceof NotFoundException) {
      res.status(404).json({ message: (error as Error).message });
      return;
    }
    next(error);
  }
});

export default router;
