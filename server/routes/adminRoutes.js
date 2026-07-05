import express from "express";

import { dashboard } from "../controllers/AdminController.js";

import {
  protect,
  admin,
} from "../middleware/Authmiddleware.js";

const router = express.Router();

router.get(
  "/dashboard",
  protect,
  admin,
  dashboard
);

export default router;
