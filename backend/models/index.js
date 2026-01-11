import { DataTypes } from 'sequelize';
import { sequelize } from '../config/Database.js';
import Zone  from './Zone.js';
import Courier  from './Courier.js';
import  Delivery  from './Delivery.js';

Zone.hasMany(Courier);
Courier.belongsTo(Zone);

Zone.hasMany(Delivery);
Delivery.belongsTo(Zone);


Courier.hasMany(Delivery);
Delivery.belongsTo(Courier);
export { sequelize, Zone, Courier, Delivery };
