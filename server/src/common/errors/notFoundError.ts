import { ERROR_CODE } from '../../config/errorCode';
import { AppError } from './appError';

export class NotFoundError extends AppError {
  constructor(message: string = 'Resource not found') {
    super(404, ERROR_CODE.NOT_FOUND, message);
  }
}
