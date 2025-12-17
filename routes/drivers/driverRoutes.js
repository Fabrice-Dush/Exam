import express from "express";
import { getMyParkingHistory } from "../../controllers/parkingController.js";
import { protect, restrictTo } from "../../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect, restrictTo("Driver"));

router.get("/my-history", getMyParkingHistory);

export default router;
