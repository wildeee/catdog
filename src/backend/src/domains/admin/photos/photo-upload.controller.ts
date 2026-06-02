import { NextFunction, Request, Response, Router } from 'express';
import { requireAdminSession } from '../../../shared/middleware/require-admin-session';
import { uploadMiddleware } from '../../../shared/multer';

const router = Router();

router.use(requireAdminSession);

router.post('/upload', (req: Request, res: Response, next: NextFunction) => {
  uploadMiddleware.single('photo')(req, res, (err) => {
    if (err) {
      res.status(400).json({ message: (err as Error).message });
      return;
    }

    if (!req.file) {
      res.status(400).json({ message: 'Nenhum arquivo enviado.' });
      return;
    }

    res.status(201).json({ url: `/uploads/${req.file.filename}` });
  });
});

export default router;
