import { DataSource } from 'typeorm';
import config from './env';
import { User } from '../entities/User.entity';

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: config.database.host,
  port: config.database.port,
  username: config.database.username,
  password: config.database.password,
  database: config.database.database,
  ssl: true,
  synchronize: config.nodeEnv === 'development', // Auto-sync in dev, use migrations in prod
  logging: config.nodeEnv === 'development',
  entities: [User],
  migrations: ['src/migrations/**/*.ts'],
  subscribers: [],
});
