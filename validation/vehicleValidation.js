import AppError from "../utils/AppError.js";

export const validateVehicle = (req, res, next) => {
  const { plateNumber, vehicleType, userId } = req.body;

  if (!plateNumber || !vehicleType || !userId) {
    return next(
      new AppError("plateNumber, vehicleType and userId are required", 400)
    );
  }

  if (plateNumber.length < 3) {
    return next(new AppError("Invalid plate number", 400));
  }

  next();
};
