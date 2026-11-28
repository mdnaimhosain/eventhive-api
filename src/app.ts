import express from "express";
import errorMiddleWare from "./middleware/error.middleware";
import router from "./modules/auth/auth.route";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("EventHive API is running");
});
app.use("/api/v1/auth", router);
app.use(errorMiddleWare);

export default app;