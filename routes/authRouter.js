import express from "express";
import {
  login_get,
  login_post,
  signup_get,
  signup_post,
} from "../controllers/authController.js";

export const authRouter = express.Router();

authRouter.get("/login", login_get);

authRouter.post("/login", login_post);

authRouter.get("/signup", signup_get);

authRouter.post("/signup", signup_post);
