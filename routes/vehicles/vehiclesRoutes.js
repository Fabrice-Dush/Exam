import express from "express";
import {
  createVehicle,
  getAllVehicles,
} from "../../controllers/vehicleController.js";

import { protect, restrictTo } from "../../middleware/authMiddleware.js";
import { validateVehicle } from "../../validation/vehicleValidation.js";

const router = express.Router();

router.use(protect, restrictTo("ParkingManager"));

router.route("/").get(getAllVehicles).post(validateVehicle, createVehicle);

export default router;
