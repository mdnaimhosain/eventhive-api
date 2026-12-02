import dotenv from "dotenv";
import type { SignOptions } from "jsonwebtoken";
import path from "node:path";

dotenv.config({
  path: path.join(process.cwd(), ".env"),
});

const requiredEnv = (name: string): string => {
  const value = process.env[name];
  if (!value) {
    throw new Error(`${name} is required`);
  }
  return value;
};

const jwtExpiresIn = process.env.JWT_EXPIRES_IN;
if (!jwtExpiresIn) {
  throw new Error("JWT_EXPIRES_IN is required");
}

export const config = {
  port: Number(process.env.PORT) || 3000,
  database_url: requiredEnv("DATABASE_URL"),
  jwt_secret: requiredEnv("JWT_SECRET"),
  jwt_expires_in: jwtExpiresIn as NonNullable<SignOptions["expiresIn"]>,
};