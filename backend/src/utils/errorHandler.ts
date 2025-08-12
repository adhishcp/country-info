import { Response } from "express";

export class ApiError extends Error {
  statusCode: number;
  details?: any;

  constructor(statusCode: number, message: string, details?: any) {
    super(message);
    this.statusCode = statusCode;
    this.details = details;
  }
}

export const handleError = (
  res: Response,
  error: unknown,
  defaultMessage = "Something went wrong"
) => {
  if (error instanceof ApiError) {
    return res.status(error.statusCode).json({
      success: false,
      message: error.message,
      ...(error.details && { details: error.details })
    });
  }

  console.error("Unexpected error", error);
  return res.status(500).json({
    success: false,
    message: defaultMessage
  });
};
