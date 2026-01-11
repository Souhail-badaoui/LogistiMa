import { DataTypes } from "sequelize";
import {sequelize} from "../config/Database.js";

export const Zone = sequelize.define('Zone', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    }
  });
export default Zone;