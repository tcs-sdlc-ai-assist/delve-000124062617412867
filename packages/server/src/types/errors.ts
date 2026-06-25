export class AppError extends Error {
  public readonly statusCode: number;
  public readonly details?: string;

  constructor(message: string, statusCode: number, details?: string) {
    super(message);
    this.name = this.constructor.name;
    this.statusCode = statusCode;
    this.details = details;
    Object.setPrototypeOf(this, new.target.prototype);
  }

  public toJSON(): { error: string; details?: string; statusCode: number } {
    return {
      error: this.message,
      details: this.details,
      statusCode: this.statusCode,
    };
  }
}

export class ValidationError extends AppError {
  constructor(message: string, details?: string) {
    super(message, 400, details);
  }
}

export class AuthenticationError extends AppError {
  constructor(message: string, details?: string) {
    super(message, 401, details);
  }
}

export class NotFoundError extends AppError {
  constructor(message: string, details?: string) {
    super(message, 404, details);
  }
}

export class ConflictError extends AppError {
  constructor(message: string, details?: string) {
    super(message, 409, details);
  }
}

export class VerificationFailedError extends AppError {
  constructor(message: string, details?: string) {
    super(message, 422, details);
  }
}

export class ServiceUnavailableError extends AppError {
  constructor(message: string, details?: string) {
    super(message, 503, details);
  }
}

export class InvalidActionLogError extends VerificationFailedError {
  constructor(message = "Invalid action log", details?: string) {
    super(message, details);
  }
}

export class ContentVersionMismatchError extends VerificationFailedError {
  constructor(message = "Content version mismatch", details?: string) {
    super(message, details);
  }
}

export class AlreadySubmittedError extends ConflictError {
  constructor(message = "Run already submitted", details?: string) {
    super(message, details);
  }
}

export class AttemptLimitExceededError extends ConflictError {
  constructor(message = "Attempt limit exceeded", details?: string) {
    super(message, details);
  }
}
