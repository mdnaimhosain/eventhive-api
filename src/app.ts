import express from "express";
import errorMiddleWare from "./middleware/error.middleware";
import router from "./modules/auth/auth.route";
import routers from "./modules/event/event.route";
import bookingRouter from "./modules/booking/booking.route";
import { init } from "./config/db";

const app = express();
let databaseReady: Promise<void> | undefined;

app.use(express.json());
app.use((req, res, next) => {
  databaseReady ??= init();
  databaseReady.then(() => next()).catch(next);
});

app.get("/", (req, res) => {
  res.send("EventHive API is running");
});
app.use("/api/v1/auth", router);
app.use("/api/v1/events",routers)
app.use("/api/v1/bookings",bookingRouter)
console.log("EVENT ROUTE LOADED");
app.use(errorMiddleWare);

export default app;

export const ensureDatabase = () => {
  databaseReady ??= init();
  return databaseReady;
};