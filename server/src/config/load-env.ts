import dotenv from 'dotenv';
import path from 'path';

const NODE_ENV = process.env.NODE_ENV ?? 'development';

dotenv.config({
  path: path.resolve(__dirname, '..', `.env.${NODE_ENV}`),
});
