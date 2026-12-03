import express from "express";
import routes from "./routes/index.js";

const app = express();
const PORT = 3000;

app.use(express.json());

// Menghubungkan seluruh API routes
app.use("/api", routes);

// Endpoint utama
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to Resilio Backend!",
    status: "Running",
  });
});

// Menjalankan server
app.listen(PORT, () => {
  console.log(`Resilio Backend running at http://localhost:${PORT}`);
});