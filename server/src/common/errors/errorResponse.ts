import type { Request, Response, NextFunction } from 'express';
import { AppError } from './appError';

export const errorResponse = (error: Error, req: Request, res: Response, _next: NextFunction) => {
  if (error instanceof AppError) {
    return res
      .status(error.statusCode)
      .json({ success: false, code: error.code, message: error.message });
  }

  if (error instanceof Error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      code: '500',
      message: 'Internal server error',
    });
  }

  return res.status(500).json({ success: false, code: '500', message: 'Unknown error' });
};
