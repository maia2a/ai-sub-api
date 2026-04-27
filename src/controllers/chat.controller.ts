import { Request, Response } from "express";
import { mockLLMResponse } from "../services/llm.service.js";

export const chatHandler = async (req: Request, res: Response) => {
  const { message } = req.body;

  if (!message) {
    return res.status(400).json({ error: "Message is required" });
  }

  const response = await mockLLMResponse(message);

  res.json({ response });
};
