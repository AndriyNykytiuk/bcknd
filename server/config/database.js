import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';

dotenv.config();

// Using SQLite for easier local development
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: './database.sqlite',
  logging: false
});

export default sequelize;
