import type { Response } from 'express';

type SuccessResponseProps<T> = {
  res: Response;
  data?: T;
  message?: string;
  statusCode?: number;
};

export const successResponse = <T>({
  res,
  data,
  message = 'Success',
  statusCode = 200,
}: SuccessResponseProps<T>) => {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
  });
};
