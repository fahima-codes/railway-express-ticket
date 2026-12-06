import { toNodeHandler } from 'better-auth/node';
import cors from 'cors';
import express, { type Express, type Request, type Response } from 'express';

import { auth } from './modules/identity/auth.ts';
import router from './routes/index.ts';

const app: Express = express();

const corsOrigin = (
  process.env.CORS_ORIGIN ?? 'http://localhost:3000'
).trim();

app.use(
  cors({
    origin: [corsOrigin, 'http://localhost:3000', 'http://127.0.0.1:3000'],
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    credentials: true,
  }),
);

// Better Auth owns /api/auth/* and must be mounted before express.json()
app.all('/api/auth/*splat', toNodeHandler(auth));

app.use(express.json());
app.use('/api/v1', router);

app.get('/', (req: Request, res: Response) => {
  res.send('Hello Rail Buddy!');
});

export default app;
