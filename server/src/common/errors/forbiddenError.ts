import { ERROR_CODE } from '../../config/errorCode';
import { AppError } from './appError';

export class ForbiddenError extends AppError {
  constructor(message: string = 'Forbidden: insufficient permissions') {
    super(403, ERROR_CODE.INSUFFICIENT_PERMISSIONS, message);
  }
}
