
import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { config } from "../config/env";
import appError from "../utils/appError";

declare global {
  namespace Express {
    interface Request {
      user?: {
        id: number;
        role: "attendee" | "organizer";
      };
    }
  }
}

const authMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return next(new appError("Unauthorized", 401));
  }

  const token = authHeader.startsWith("Bearer ")
    ? authHeader.slice(7)
    : authHeader;

  if (!token.trim()) {
    return next(new appError("Unauthorized", 401));
  }

  try {
    const decoded = jwt.verify(token, config.jwt_secret);

    if (
      typeof decoded !== "object" ||
      decoded === null ||
      !Number.isInteger(decoded.id) ||
      decoded.id <= 0 ||
      !["attendee", "organizer"].includes(decoded.role)
    ) {
      return next(new appError("Unauthorized", 401));
    }

    req.user = {
      id: decoded.id,
      role: decoded.role as "attendee" | "organizer",
    };

    next();
  } catch (error) {
    next(new appError("Unauthorized", 401));
  }
};

const organizerMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (req.user?.role !== "organizer") {
    return next(new appError("Forbidden", 403));
  }

  next();
};

export default authMiddleware;
export { organizerMiddleware };

