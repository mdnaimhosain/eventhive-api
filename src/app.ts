import express from "express";
import errorMiddleWare from "./middleware/error.middleware";
import router from "./modules/auth/auth.route";
import routers from "./modules/event/event.route";
import bookingRouter from "./modules/booking/booking.route";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("EventHive API is running");
});
app.use("/api/v1/auth", router);
app.use("/api/v1/events",routers)
app.use("/api/v1/bookings",bookingRouter)
console.log("EVENT ROUTE LOADED");
app.use(errorMiddleWare);

export default app;