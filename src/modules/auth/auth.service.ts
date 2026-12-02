import bcrypt from "bcrypt";
import { createUser, getUserByEmail } from "./auth.repository";
import { config } from "../../config/env";
import appError from "../../utils/appError";
import jwt, { type SignOptions } from "jsonwebtoken";

const signup = async (
  name: string,
  email: string,
  password: string,
  role: string = "attendee"
) => {
  const existingUser = await getUserByEmail(email);

  if (existingUser) {
 
throw new appError("Email already registered", 409);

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
  throw new appError("Invalid Email Or Password", 401);
}

  const options: SignOptions = {
    expiresIn: config.jwt_expires_in,
};

  const token = jwt.sign(
    { id: user.id, role: user.role },
      config.jwt_secret,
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