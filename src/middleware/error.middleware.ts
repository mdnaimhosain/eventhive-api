import { Request, Response, NextFunction } from "express";
import appError from "../utils/appError";

const errorMiddleWare = (
  err: unknown,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const knownError = err instanceof appError;
  const statusCode = knownError ? err.statusCode : 500;

  if (knownError && err.errors) {
    return res.status(statusCode).json({
      success: false,
      message: "Validation Error",
      errors: err.errors,
    });
  }

  res.status(statusCode).json({
    success: false,
    message: knownError ? err.message : "Internal Server Error",
  });
};

export default errorMiddleWare;