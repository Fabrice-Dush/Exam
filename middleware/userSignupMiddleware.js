import filterObject from "../helpers/filterObject.js";

export const userSignUpMiddleware = function (req, res, next) {
  req.body = filterObject(req.body, "role");

  req.body.role = "Driver";

  next();
};

export const adminSignUpMiddleware = function (req, res, next) {
  req.body.role = "ParkingManager";

  next();
};
