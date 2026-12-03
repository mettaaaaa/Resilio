import express from "express";
import cors from "cors";
import routes from "./routes/index.js";
import { env } from "./config/env.js";
import { errorHandler, notFoundHandler } from "./middleware/error.middleware.js";

const app = express();

app.use(cors({ origin: env.CORS_ORIGIN.split(",") }));
app.use(express.json());

app.use("/api", routes);

// Endpoint utama: harus SEBELUM notFoundHandler
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to Resilio Backend!",
    status: "Running",
  });
});

// Dua baris ini harus paling bawah, sebelum app.listen
app.use(notFoundHandler); // menangkap semua route yang tidak cocok di atas
app.use(errorHandler); // harus paling terakhir

app.listen(env.PORT, () => {
  console.log(`Resilio Backend running at http://localhost:${env.PORT}`);
});