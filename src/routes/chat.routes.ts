import { Router } from "express";
import { chatHandler } from "../controllers/chat.controller.js";

export const chatRoutes = (middleware: any) => {
  const router = Router();

  router.post("/chat", middleware, chatHandler);

  return router;
};
