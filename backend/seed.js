import { sequelize, Zone, Courier } from './models/index.js';

async function seed() {
  await sequelize.sync({ force: true }); 

  const zone1 = await Zone.create({ name: 'Sidi Maarif' });
  const zone2 = await Zone.create({ name: 'Gauthier' });

 await Courier.bulkCreate([
  { name: 'Ali', phone: '0612345678', isActive: true, capacity: 3, ZoneId: zone1.id },
  { name: 'Sara', phone: '0698765432', isActive: true, capacity: 2, ZoneId: zone2.id }
]);
  console.log('Seeding completed ✅');
  process.exit();
}

seed().catch(err => console.error(err));

