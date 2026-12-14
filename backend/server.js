
import express from "express";
import { app } from "./expressApp.js";

import errorHandler from "./middleware/errorHandler.js";
import thoughtsRouter from "./routes/thoughts.js";
import authRouter from "./routes/auth.js";
import userRouter from "./routes/user.js";
import commentRouter from "./routes/comments.js";
import darkmodeRouter from "./routes/darkMode.js";
import settingsRouter from "./routes/settings.js";
import uploadAvatarRouter from "./routes/uploadAvatar.js";

app.use(thoughtsRouter);
app.use(authRouter);
app.use(userRouter);
app.use(commentRouter);
app.use(darkmodeRouter);
app.use(settingsRouter);
app.use(uploadAvatarRouter);

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Acorn Lab API is running",
  });
});

app.use(errorHandler);

export default app;
