import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import db from "../config/connect.js";
import AppError from "../utils/AppError.js";

export const signup = async function (req, res, next) {
  try {
    const { fullName, phone, password, role } = req.body;

    if (!fullName || !phone || !password)
      return next(
        new AppError("fullName, phone and password are required", 400)
      );

    const [existingUser] = await db.execute(
      "SELECT userId FROM users WHERE phone = ?",
      [phone]
    );

    if (existingUser.length > 0)
      return next(new AppError("User already exists", 409));

    const hashedPassword = await bcrypt.hash(password, 12);

    const [result] = await db.execute(
      `INSERT INTO users (fullName, phone, password, role)
       VALUES (?, ?, ?, ?)`,
      [fullName, phone, hashedPassword, role || "Driver"]
    );

    res.status(201).json({
      status: "success",
      message: "Account created successfully",
      userId: result.insertId,
    });
  } catch (err) {
    next(new AppError(err.message ?? err, 500));
  }
};

export const login = async function (req, res, next) {
  try {
    const { phone, password } = req.body;

    if (!phone || !password)
      return next(new AppError("phone and password are required", 400));

    const [users] = await db.execute("SELECT * FROM users WHERE phone = ?", [
      phone,
    ]);

    if (users.length === 0)
      return next(new AppError("Wrong email or password", 401));

    const user = users[0];

    const isPasswordCorrect = await bcrypt.compare(password, user.password);

    if (!isPasswordCorrect)
      return next(new AppError("Wrong email or password", 401));

    const token = jwt.sign(
      { userId: user.userId, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.status(200).json({
      status: "success",
      message: "successfully logged in",
      token,
    });
  } catch (err) {
    next(new AppError(err.message ?? err, 500));
  }
};
