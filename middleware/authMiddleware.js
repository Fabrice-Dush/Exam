import jwt from "jsonwebtoken";
import db from "../config/connect.js";
import AppError from "../utils/AppError.js";

export const protect = async function (req, res, next) {
  try {
    let token;

    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      token = req.headers.authorization.split(" ")[1];
    }

    if (!token) return next(new AppError("Login to get access", 401));

    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (err) {
      return next(
        new AppError("Invalid or expired token. Please log in again.", 401)
      );
    }

    const [users] = await db.execute(
      "SELECT userId, role FROM users WHERE userId = ?",
      [decoded.userId]
    );

    if (users.length === 0)
      return next(
        new AppError("The user belonging to this token no longer exists.", 401)
      );

    req.user = users[0];

    next();
  } catch (err) {
    next(new AppError(err.message ?? err, 500));
  }
};

export const restrictTo = (...roles) => {
  return function (req, res, next) {
    try {
      if (!req.user)
        return next(
          new AppError("Access denied. User not authenticated.", 401)
        );

      if (!roles.includes(req.user.role))
        return next(
          new AppError(
            "You do not have permission to perform this action.",
            403
          )
        );

      next();
    } catch (err) {
      next(new AppError(err.message ?? err, 500));
    }
  };
};
