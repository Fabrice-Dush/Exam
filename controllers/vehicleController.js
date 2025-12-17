import db from "../config/connect.js";
import AppError from "../utils/AppError.js";

export const createVehicle = async function (req, res, next) {
  try {
    const { plateNumber, vehicleType, userId } = req.body;

    const [existingVehicle] = await db.execute(
      "SELECT vehicleId FROM vehicles WHERE plateNumber = ?",
      [plateNumber]
    );

    if (existingVehicle.length > 0)
      return next(new AppError("Vehicle already exists", 409));

    const [users] = await db.execute(
      "SELECT userId FROM users WHERE userId = ?",
      [userId]
    );

    if (users.length === 0) return next(new AppError("User not found", 404));

    const [result] = await db.execute(
      `INSERT INTO vehicles (plateNumber, vehicleType, userId)
       VALUES (?, ?, ?)`,
      [plateNumber, vehicleType, userId]
    );

    res.status(201).json({
      status: "success",
      message: "Vehicle created successfully",
      vehicleId: result.insertId,
    });
  } catch (err) {
    next(new AppError(err.message ?? err, 500));
  }
};

export const getAllVehicles = async function (req, res, next) {
  try {
    const [vehicles] = await db.execute(
      `SELECT 
          v.vehicleId,
          v.plateNumber,
          v.vehicleType,
          v.userId,
          u.fullName AS ownerName,
          u.phone AS ownerPhone
       FROM vehicles v
       JOIN users u ON v.userId = u.userId
       ORDER BY v.vehicleId DESC`
    );

    res.status(200).json({
      status: "success",
      results: vehicles.length,
      data: vehicles,
    });
  } catch (err) {
    next(new AppError(err.message ?? err, 500));
  }
};
