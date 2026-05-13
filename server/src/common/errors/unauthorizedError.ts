import { ERROR_CODE } from '../../config/errorCode';
import { AppError } from './appError';

export class UnauthorizedError extends AppError {
  constructor(message: string = 'Invalid credentials') {
    super(401, ERROR_CODE.UNAUTHENTICATED, message);
  }
}
