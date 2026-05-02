import { Router } from "express";
import authController from "../controllers/authController.js";
export default Router().post("/register", authController);