import express from "express";
import {
  registerUser,
  loginUser,
  getProfile,
} from "../controllers/Authcontroller.js";

import { protect } from "../middleware/Authmiddleware.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/profile", protect, getProfile);

export default router;
