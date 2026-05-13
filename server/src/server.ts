import './config/load-env';
import app from './app';
import { connectDB } from './database/prisma';

const PORT = 8000;

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log('production', process.env.NODE_ENV === 'production');
      console.log(`Server running on ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Failed to connect to database:', err);
    process.exit(1);
  });
