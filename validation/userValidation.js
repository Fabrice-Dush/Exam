import AppError from "../utils/AppError.js";

export const validateUserSignup = (req, res, next) => {
  const { fullName, phone, password } = req.body;

  if (!fullName || !phone || !password) {
    return next(new AppError("fullName, phone and password are required", 400));
  }

  const rwandaPhoneRegex = /^07[2389][0-9]{7}$/;

  if (!rwandaPhoneRegex.test(phone)) {
    return next(
      new AppError(
        "Invalid phone number. Use Rwanda format: 07(2|3|8|9)XXXXXXX",
        400
      )
    );
  }

  if (password.length < 6) {
    return next(
      new AppError("Password must be at least 6 characters long", 400)
    );
  }

  next();
};
