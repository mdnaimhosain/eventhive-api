import bcrypt from "bcrypt";
import { createUser, getUserByEmail } from "./auth.repository";

const signup = async (
  name: string,
  email: string,
  password: string,
  role: string = "attendee"
) => {
  const existingUser = await getUserByEmail(email);

  if (existingUser) {
    throw new Error("Email already exists");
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

export { signup };