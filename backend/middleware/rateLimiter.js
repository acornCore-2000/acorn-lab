import rateLimit, { ipKeyGenerator } from "express-rate-limit";

export const rateLimiter = rateLimit({
  windowMs: 1000 * 60 * 10,
  max: 5,
  keyGenerator: (req) => {
    return req.user?.id ?? ipKeyGenerator(req.ip);
  },
  message: {
    success: false,
    message: "too many requests!",
  },
});
