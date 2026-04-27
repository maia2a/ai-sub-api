import { initDB } from "./database/db.js";
import { createApp } from "./app.js";

const start = async () => {
  const db = await initDB();

  const app = createApp(db);

  app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
  });
};

start();
