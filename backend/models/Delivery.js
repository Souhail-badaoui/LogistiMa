import { DataTypes } from "sequelize";
import { sequelize } from "../config/Database.js";

  export const Delivery = sequelize.define('Delivery', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  address: { type: DataTypes.STRING, allowNull: false },
  price: { type: DataTypes.FLOAT, allowNull: false },
  status: { type: DataTypes.ENUM('PENDING', 'ASSIGNED', 'DELIVERED'),defaultValue: 'PENDING'},
  zoneId : {type: DataTypes.INTEGER, allowNull: true, references: { model: 'Zones', key: 'id' }},
  });
export default Delivery