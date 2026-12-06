import app from './app.ts';
import { connectToMongoDB } from './config/db.ts';

const port = Number(process.env.PORT ?? 5000);

async function startServer() {
  await connectToMongoDB();
  app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
