import { Worker } from 'bullmq';
import { redisConnection } from '../redis/connection.js';
import { assignDelivery } from '../services/dispatch.service.js';

const worker = new Worker(
  'delivery-queue',
  async job => {
    const { address, price, zoneId } = job.data;

    const delivery = await assignDelivery({
      address,
      price,
      zoneId
    });

    return delivery;
  },
  {
    connection: redisConnection
  }
);

worker.on('completed', job => {
  console.log(`Delivery ${job.id} assigned successfully`);
});

worker.on('failed', (job, err) => {
  console.error(`Job ${job.id} failed`, err.message);
});