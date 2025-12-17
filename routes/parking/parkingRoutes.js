import express from "express";
import {
  recordEntry,
  recordExit,
  getActiveParking,
  getRevenueReport,
  getCompletedParking,
} from "../../controllers/parkingController.js";

import { protect, restrictTo } from "../../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect, restrictTo("ParkingManager"));

router.post("/entry", recordEntry);
router.post("/exit", recordExit);
router.get("/active", getActiveParking);
router.get("/completed", getCompletedParking);
router.get("/reports", getRevenueReport);

export default router;
