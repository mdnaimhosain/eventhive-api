import { Request, Response, NextFunction } from "express";
import appError from "../utils/appError";

const errorMiddleWare = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const statusCode = err instanceof appError ? err.statusCode : 500;

  if (err.errors) {
    return res.status(statusCode).json({
      success: false,
      message: "Validation Error",
      errors: err.errors,
    });
  }

  res.status(statusCode).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
};

export default errorMiddleWare;