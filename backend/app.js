import express from 'express';
import { sequelize } from './models/index.js';
import deliveryRoutes from './routes/delivery.routes.js';

const PORT = process.env.PORT || 3000;
const app = express();
app.use(express.json());

app.use('/deliveries', deliveryRoutes);
app.get('/', (req, res) => {
  res.send('Hello, World!');
}   
);
sequelize.sync({force : true})
  .then(() => console.log('Database synced'))
  .catch(err => console.error(err));
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});