import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { env } from "../config/env";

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
)  => {
   

  const authHeader = req.headers.authorization;
    console.log("AUTH MIDDLEWARE HIT");
    console.log("AUTH HEADER:", authHeader ? "Received" : "Missing");


  if (!authHeader) {
    const error: any = new Error("Unauthorized");
    error.statusCode = 401;
    return next(error);
  }

  const token = authHeader.startsWith("Bearer ")
    ? authHeader.slice(7)
    : authHeader;
  console.log("AUTH HEADER:", authHeader);

  try {
    const decoded = jwt.verify(token, env.JWT_SECRET);

    if (typeof decoded !== "object" || decoded === null) {
      const error: any = new Error("Unauthorized");
      error.statusCode = 401;
      return next(error);
    }

    req.user = {
      id: Number(decoded.id),
      role: decoded.role as "attendee" | "organizer",
      
    };


    next();
  } catch (error) {
    const authError: any = new Error("Unauthorized");
    authError.statusCode = 401;
    next(authError);
  }
};

const organizerMiddleware = (
    req:Request,
    res:Response,
    next:NextFunction
) =>{
    if(req.user?.role !=="organizer"){
        const error:any = new Error("Forbidden")
        error.statusCode=403
        return next(error)
    }
    next()
}

export default authMiddleware
export{organizerMiddleware}