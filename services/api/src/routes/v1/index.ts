import { Router } from "express";
import { authRouter } from "./auth";

export const v1Router = Router();

v1Router.use("/auth", authRouter);

v1Router.get("/health", (req, res) => {
  res.json({ status: "OK", timestamp: new Date() });
});
