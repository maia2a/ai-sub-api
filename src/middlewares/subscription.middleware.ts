import { Request, Response, NextFunction } from "express";
import { getUserById, updateUser } from "../database/user.repository.js";
import { checkRateLimit } from "../utils/rateLimiter.js";

export const subscriptionMiddleware = (db: any) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    const userId = req.headers["x-user-id"] as string;

    if (!userId) {
      return res.status(400).json({ error: "User ID missing" });
    }

    const user = await getUserById(db, userId);

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    if (user.plan === "PRO") {
      return next();
    }

    const allowed = checkRateLimit(user);

    if (!allowed) {
      return res.status(429).json({
        error: "Rate limit exceeded (FREE plan = 5/day)",
      });
    }

    await updateUser(db, user);

    next();
  };
};
