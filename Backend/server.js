import 'dotenv/config';
import app from './app.js';
import prisma from './config/database.js';

const PORT = process.env.PORT || 5000;

async function start() {
  try {
    await prisma.$connect();
    console.log('Database connected.');
  } catch (error) {
    console.error('Database connection failed:', error.message);
    process.exit(1);
  }

  app.listen(PORT, () => {
    console.log(`BLACKDREAD API running on port ${PORT}`);
    console.log(`Server: http://localhost:${PORT}`);
  });
}

start();
