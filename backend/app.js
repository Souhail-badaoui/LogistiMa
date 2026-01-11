import express from 'express';
import { sequelize } from './models/index.js';

const app = express();
const PORT = process.env.PORT || 3000;
app.get('/', (req, res) => {
  res.send('Hello, World!');
}   
);
sequelize.sync({alter :true})
  .then(() => console.log('Database synced'))
  .catch(err => console.error(err));
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});