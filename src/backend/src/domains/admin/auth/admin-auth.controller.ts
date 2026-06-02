import { NextFunction, Request, Response, Router } from 'express';
import { verifyAdminCredentials } from './admin-auth.service';

const router = Router();

router.post('/login', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { username, password } = req.body as { username?: string; password?: string };

    if (!username || !password) {
      res.status(400).json({ message: 'Usuário e senha são obrigatórios.' });
      return;
    }

    const valid = await verifyAdminCredentials(username, password);

    if (!valid) {
      res.status(401).json({ message: 'Usuário ou senha incorretos.' });
      return;
    }

    req.session.adminAuthenticated = true;
    res.status(200).json({ message: 'Autenticado com sucesso.' });
  } catch (error) {
    next(error);
  }
});

router.delete('/session', (req: Request, res: Response, next: NextFunction) => {
  req.session.destroy((err) => {
    if (err) {
      next(err);
      return;
    }
    res.status(200).json({ message: 'Sessão encerrada.' });
  });
});

export default router;
