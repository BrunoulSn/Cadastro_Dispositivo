import { DataTypes } from "sequelize";
import { sequelize } from "../database.js";

export const Device = sequelize.define("Device", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  name: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  mac: {
    type: DataTypes.STRING(32),
    allowNull: false,
    unique: true
  },
  status: {
    type: DataTypes.ENUM("ATIVO", "INATIVO"),
    defaultValue: "ATIVO"
  }
}, {
  tableName: "devices",
  timestamps: true,
  createdAt: "created_at",
  updatedAt: false
});
