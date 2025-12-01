import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config();
let sequelize;

if (process.env.NODE_ENV === "test") {
  // Use in-memory SQLite for tests to avoid external DB dependency
  sequelize = new Sequelize("sqlite::memory:", {
    logging: false,
  });
} else {
  sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASS,
    {
      host: process.env.DB_HOST,
      dialect: "mysql",
      port: process.env.DB_PORT,
    }
  );
}

export { sequelize };
