import { Request, Response, NextFunction } from 'express';

export function checkApiKey(req: Request, res: Response, next: NextFunction) {
  const apiKey = process.env.API_KEY;

  if (apiKey !== req.headers['api-key']) {
    return res.status(401).json({ error: true });
  }

  next();
}