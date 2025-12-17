import express from "express";
import db from "./config/connect.js";
import dotenv from "dotenv";
import globalErrorHandlingMiddleware from "./middleware/globalErrorHandlingMiddleware.js";
import authRouter from "./routes/auth/authRoutes.js";
import adminRouter from "./routes/parking manager/parkingManagerRoutes.js";
import vehicleRouter from "./routes/vehicles/vehiclesRoutes.js";
import driverRouter from "./routes/drivers/driverRoutes.js";
import parkingRouter from "./routes/parking/parkingRoutes.js";

dotenv.config({ path: `./config.env` });

const app = express();

app.use(express.json());

app.get("/", (req, res) =>
  res.status(200).json({
    status: "success",
    message: "Welcome to the parking management system",
  })
);

app.use("/api/auth", authRouter);
app.use("/api/admin", adminRouter);
app.use("/api/vehicles", vehicleRouter);
app.use("/api/parking", parkingRouter);
app.use("/api/drivers", driverRouter);

//? global error handling middleware
app.use(globalErrorHandlingMiddleware);

app.listen(process.env.PORT, () =>
  console.log(`App is listening on port ${process.env.PORT}`)
);

export default app;
