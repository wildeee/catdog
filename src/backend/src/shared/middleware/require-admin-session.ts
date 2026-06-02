import { NextFunction, Request, Response } from 'express';

export function requireAdminSession(req: Request, res: Response, next: NextFunction): void {
  if (req.session.adminAuthenticated !== true) {
    res.status(401).json({ message: 'Não autenticado.' });
    return;
  }
  next();
}
