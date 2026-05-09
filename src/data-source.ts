import { DataSource } from 'typeorm';
import { ConfigService } from '@nestjs/config';
import { config } from 'dotenv';
config();

const configService = new ConfigService();

const password = configService.get<string>('DB_PASSWORD');
if (!password) {
  throw new Error('DB_PASSWORD is not set in .env file!');
}

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: configService.get<string>('DB_HOST', 'localhost'),
  port: configService.get<number>('DB_PORT', 5432),
  username: configService.get<string>('DB_USERNAME', 'postgres'),
  password,
  database: configService.get<string>('DB_NAME', 'trello-project-database'),

  entities: ['src/**/*.entity.ts'],
  migrations: ['src/migrations/**/*.ts'],

  logging: false,
  synchronize: false,
  migrationsRun: false,
});
