import db from "../config/connect.js";
import AppError from "../utils/AppError.js";

export const recordEntry = async (req, res, next) => {
  try {
    const { vehicleId } = req.body;

    if (!vehicleId) return next(new AppError("vehicleId is required", 400));

    const [vehicle] = await db.execute(
      "SELECT vehicleId FROM vehicles WHERE vehicleId = ?",
      [vehicleId]
    );

    if (vehicle.length === 0)
      return next(new AppError("Vehicle not found", 404));

    const [active] = await db.execute(
      "SELECT recordId FROM parkingRecord WHERE vehicleId = ? AND exitTime IS NULL",
      [vehicleId]
    );

    if (active.length > 0)
      return next(new AppError("Vehicle already parked", 400));

    await db.execute(
      `INSERT INTO parkingRecord (entryTime, vehicleId, recordedBy)
       VALUES (NOW(), ?, ?)`,
      [vehicleId, req.user.userId]
    );

    res.status(201).json({
      status: "success",
      message: "Vehicle entry recorded",
    });
  } catch (err) {
    next(new AppError(err.message ?? err, 500));
  }
};

export const recordExit = async (req, res, next) => {
  try {
    const { recordId } = req.body;

    if (!recordId) return next(new AppError("recordId is required", 400));

    const [records] = await db.execute(
      "SELECT * FROM parkingRecord WHERE recordId = ? AND exitTime IS NULL",
      [recordId]
    );

    if (records.length === 0)
      return next(new AppError("Active parking record not found", 404));

    const record = records[0];

    const entry = new Date(record.entryTime);
    const exit = new Date();

    let hours = Math.ceil((exit - entry) / (1000 * 60 * 60));

    let amount = 1500;
    if (hours > 1) amount += (hours - 1) * 1000;

    await db.execute(
      `UPDATE parkingRecord
       SET exitTime = NOW(),
           totalHours = ?,
           totalAmount = ?
       WHERE recordId = ?`,
      [hours, amount, recordId]
    );

    res.status(200).json({
      status: "success",
      message: "Vehicle exit recorded",
      totalHours: hours,
      totalAmount: amount,
    });
  } catch (err) {
    next(new AppError(err.message ?? err, 500));
  }
};

export const getActiveParking = async (req, res, next) => {
  try {
    const [records] = await db.execute(
      `SELECT p.recordId, v.plateNumber, v.vehicleType, p.entryTime
       FROM parkingRecord p
       JOIN vehicles v ON p.vehicleId = v.vehicleId
       WHERE p.exitTime IS NULL`
    );

    res.status(200).json({
      status: "success",
      results: records.length,
      data: records,
    });
  } catch (err) {
    next(new AppError(err.message ?? err, 500));
  }
};

export const getCompletedParking = async (req, res, next) => {
  try {
    const [records] = await db.execute(
      `SELECT p.recordId, v.plateNumber, v.vehicleType, p.entryTime, p.exitTime
       FROM parkingRecord p
       JOIN vehicles v ON p.vehicleId = v.vehicleId
       WHERE p.exitTime IS NOT NULL`
    );

    res.status(200).json({
      status: "success",
      results: records.length,
      data: records,
    });
  } catch (err) {
    next(new AppError(err.message ?? err, 500));
  }
};

export const getMyParkingHistory = async (req, res, next) => {
  try {
    const [records] = await db.execute(
      `SELECT p.*
       FROM parkingRecord p
       JOIN vehicles v ON p.vehicleId = v.vehicleId
       WHERE v.userId = ?
       ORDER BY p.entryTime DESC`,
      [req.user.userId]
    );

    res.status(200).json({
      status: "success",
      results: records.length,
      data: records,
    });
  } catch (err) {
    next(new AppError(err.message ?? err, 500));
  }
};

export const getRevenueReport = async (req, res, next) => {
  try {
    const { type } = req.query;

    let query = "";

    if (type === "daily") {
      query = `
        SELECT DATE(exitTime) AS date, SUM(totalAmount) AS revenue
        FROM parkingRecord
        WHERE exitTime IS NOT NULL
        GROUP BY DATE(exitTime)
      `;
    } else if (type === "monthly") {
      query = `
        SELECT DATE_FORMAT(exitTime, '%Y-%m') AS month, SUM(totalAmount) AS revenue
        FROM parkingRecord
        WHERE exitTime IS NOT NULL
        GROUP BY month
      `;
    } else {
      return next(new AppError("Invalid report type", 400));
    }

    const [report] = await db.execute(query);

    res.status(200).json({
      status: "success",
      data: report,
    });
  } catch (err) {
    next(new AppError(err.message ?? err, 500));
  }
};
