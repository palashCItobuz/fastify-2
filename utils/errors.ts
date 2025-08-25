export class AppError extends Error {
  statusCode: number;
  details?: any;

  constructor(message: string, statusCode = 500, details?: any) {
    super(message);
    this.statusCode = statusCode;
    this.details = details;
    Error.captureStackTrace(this, this.constructor);
  }
}

export const BadRequestError = (msg: string, details?: any) =>
  new AppError(msg, 400, details);

export const NotFoundError = (msg: string, details?: any) =>
  new AppError(msg, 404, details);

export const ConflictError = (msg: string, details?: any) =>
  new AppError(msg, 409, details);