import express from "express";
import cors from "cors";
import routes from "./routes/index.js";
import { env } from "./config/env.js";
import {
  errorHandler,
  notFoundHandler,
} from "./middleware/error.middleware.js";

const app = express();

app.use(cors({ origin: env.CORS_ORIGIN.split(",") }));
app.use(express.json());

app.use("/api", routes);

app.get("/", (req, res) => {
  res.json({
    message: "Welcome to Resilio Backend!",
    status: "Running",
  });
});

app.use(notFoundHandler);
app.use(errorHandler);

export default app;