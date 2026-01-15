import { Queue } from 'bullmq';
import { redisConnection } from '../redis/connection.js';

export const deliveryQueue = new Queue('delivery-queue', {
  connection: redisConnection
});