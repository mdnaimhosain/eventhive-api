
import app, { ensureDatabase } from "./app";
import { config } from "./config/env";

const startServer = async () => {
  await ensureDatabase();
  app.listen(config.port, () => {
    console.log(`Server is running successfully on port ${config.port}`);
  });
};

startServer().catch((error: unknown) => {
  console.error("Database connection failed; server was not started.", error);
  process.exitCode = 1;
});