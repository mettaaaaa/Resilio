import app from "./app.js";
import { env } from "./config/env.js";

app.listen(env.PORT, () => {
  console.log(`Resilio Backend running at http://localhost:${env.PORT}`);
});