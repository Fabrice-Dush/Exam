import mysql from "mysql2/promise";

import dotenv from "dotenv";
dotenv.config({ path: "./config.env" });

const db = mysql.createPool({
  host: process.env.DATABASE_HOST,
  user: process.env.DATABASE_USER,
  password: process.env.DATABASE_PASSWORD,
  database: process.env.DATABASE,
});

//? Test connection
try {
  const connection = await db.getConnection();
  console.log("🎉🎉🎉 Database connected successfully!");
  connection.release();
} catch (error) {
  console.error("⛔⛔⛔ MySQL connection failed:", error.message);
}

export default db;
