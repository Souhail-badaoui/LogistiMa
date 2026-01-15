import { sequelize, Courier, Delivery } from '../models/index.js';
import { Op } from 'sequelize';

export async function assignDelivery({ address, price, zoneId }) {
  const transaction = await sequelize.transaction();

  try {
    const courier = await Courier.findOne({
      where: {
        ZoneId: zoneId,           
        isActive: true, 
        capacity: { [Op.gt]: 0 }
      },
      lock: transaction.LOCK.UPDATE,
      transaction
    });

    if (!courier) {
      throw new Error('NO_COURIER_AVAILABLE');
    }

    const delivery = await Delivery.create({
      address,
      price,
      ZoneId: zoneId,          
      CourierId: courier.id, 
      status: 'assigned'
    }, { transaction });

    courier.capacity -= 1;
    if (courier.capacity === 0) {
      courier.isActive = false; 
    }

    await courier.save({ transaction });

    await transaction.commit();
    return delivery;

  } catch (error) {
    await transaction.rollback();
    throw error;
  }
}
