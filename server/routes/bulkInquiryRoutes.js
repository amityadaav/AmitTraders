import express from "express";
import {
  createInquiry,
  getAllInquiry,
} from "../controllers/BulkInquiryController.js";

import { protect, admin } from "../middleware/Authmiddleware.js";

const router = express.Router();

router.post("/", createInquiry);
router.get("/", protect, admin, getAllInquiry);

export default router;
