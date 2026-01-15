import { deliveryQueue } from '../queues/delivery.queue.js';

export async function createDelivery(req, res) {
  try {
    await deliveryQueue.add('assign-delivery', {
      address: req.body.address,
      price: req.body.price,
      zoneId: req.body.zoneId
    });

    res.status(202).json({
      message: 'Delivery queued successfully'
    });

  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
}
