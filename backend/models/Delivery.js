import { DataTypes } from "sequelize";
import { sequelize } from "../config/Database.js";

  export const Delivery = sequelize.define('Delivery', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    address: {
      type: DataTypes.STRING,
      allowNull: false
    },
    status: {
      type: DataTypes.ENUM('PENDING', 'ASSIGNED', 'DELIVERED'),
      defaultValue: 'PENDING'
    }
  });
export default Delivery