import { DataTypes } from "sequelize";
import { sequelize } from "../config/Database.js";

  export const Courier = sequelize.define('Courier', {
 id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING, allowNull: false },
  phone: { type: DataTypes.STRING, allowNull: false },
  capacity: { type: DataTypes.INTEGER, allowNull: false },
  availableSlots: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 1 },
  isActive: { type: DataTypes.BOOLEAN, defaultValue: true }
});
export default Courier;