import bcrypt from "bcrypt";
// import jwt from "jsonwebtoken";
import { createUser, getUserByEmail } from "./auth.repository";
import { env } from "../../config/env";
import jwt, { type SignOptions } from "jsonwebtoken";

const signup = async (
  name: string,
  email: string,
  password: string,
  role: string = "attendee"
) => {
  const existingUser = await getUserByEmail(email);

  if (existingUser) {
  const error: any = new Error("Email already registered");
  error.statusCode = 409;
  throw error;
}

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await createUser(
    name,
    email,
    hashedPassword,
    role
  );

  return user;
};

const login = async (email: string, password: string) => {
  const user = await getUserByEmail(email);

  if (!user || !(await bcrypt.compare(password, user.password))) {
    const error: any = new Error("Invalid Email Or Password");
    error.statusCode = 401;
    throw error;
  }

  const options: SignOptions = {
  expiresIn: env.JWT_EXPIRES_IN as NonNullable<SignOptions["expiresIn"]>,
};

  const token = jwt.sign(
    { id: user.id, role: user.role },
    env.JWT_SECRET,
    options
  );

  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  };
};

export { signup, login };