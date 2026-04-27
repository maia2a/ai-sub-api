import express from "express";
import { chatRoutes } from "./routes/chat.routes.js";
import { subscriptionMiddleware } from "./middlewares/subscription.middleware.js";

export const createApp = (db: any) => {
  const app = express();

  app.use(express.json());

  app.use(chatRoutes(subscriptionMiddleware(db)));

  return app;
};
