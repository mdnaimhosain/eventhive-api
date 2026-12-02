import  { pool } from "../../config/db";
import appError from "../../utils/appError";

const getUserByEmail = async (email: string) => {
  const result = await pool
  .query(
    "SELECT id, name, email, password, role FROM users WHERE email = $1",
    [email]
  );

  return result.rows[0];
};

const createUser = async (
  name: string,
  email: string,
  password: string,
  role: string
) => {
  try {
    const result = await pool.query(
      `INSERT INTO users(name, email, password, role)
       VALUES($1, $2, $3, $4)
       RETURNING id, name, email, role, created_at, updated_at`,
      [name, email, password, role]
    );

    return result.rows[0];
  } catch (error) {
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "23505"
    ) {
      throw new appError("Email already registered", 409);
    }

    throw error;
  }
};

export { getUserByEmail, createUser };
