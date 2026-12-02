
import app from "./app";
import { env } from "./config/env";
import pool from "./config/db";

const startServer = async () => {
  await pool.query("SELECT NOW()");
  console.log("Database Connected Successfully");

  app.listen(env.PORT, () => {
    console.log(`Server is running successfully on port ${env.PORT}`);
  });
};

startServer().catch((error: unknown) => {
  console.error("Database connection failed; server was not started.", error);
  process.exitCode = 1;
});