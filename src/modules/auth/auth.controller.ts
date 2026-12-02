import { Request, Response, NextFunction } from "express";
import { login, signup } from "./auth.service";
import appError from "../../utils/appError";

const signupController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { name, email, password, role } = req.body || {};

    const errors: { field: string; message: string }[] = [];

    if (!name || typeof name !== "string") {
      errors.push({ field: "name", message: "Name is required" });
    }

    if (!email || typeof email !== "string") {
      errors.push({ field: "email", message: "Email is required" });
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.push({ field: "email", message: "Invalid email format" });
    }

    if (!password || typeof password !== "string") {
      errors.push({ field: "password", message: "Password is required" });
    } 
    

    if (
      role !== undefined &&
      (typeof role !== "string" ||
        !["attendee", "organizer"].includes(role))
    ) {
      errors.push({
        field: "role",
        message: "Role must be attendee or organizer",
      });
    }

    if (errors.length > 0) {
      throw new appError("Validation Error", 400, errors);
    }

    const user = await signup(name, email, password, role);

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

const loginController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { email, password } = req.body || {};

    const errors: { field: string; message: string }[] = [];

    if (!email || typeof email !== "string") {
      errors.push({ field: "email", message: "Email is required" });
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.push({ field: "email", message: "Invalid email format" });
    }

    if (!password || typeof password !== "string") {
      errors.push({ field: "password", message: "Password is required" });
    }

    if (errors.length > 0) {
      throw new appError("Validation Error", 400, errors);
    }

    const user = await login(email, password);

    res.status(200).json({
      success: true,
      message: "Login successful",
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

export { signupController, loginController };