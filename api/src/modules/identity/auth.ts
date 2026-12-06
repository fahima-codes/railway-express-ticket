import crypto from 'node:crypto';
import { betterAuth } from 'better-auth';
import { mongodbAdapter } from 'better-auth/adapters/mongodb';
import 'dotenv/config';

import { client, db } from '../../config/db.ts';

const authBaseUrl = (
  process.env.BETTER_AUTH_URL ?? 'http://localhost:5000'
).trim();

const corsOrigin = (
  process.env.CORS_ORIGIN ?? 'http://localhost:3000'
).trim();

export const auth = betterAuth({
  baseURL: authBaseUrl,
  secret: process.env.BETTER_AUTH_SECRET,
  database: mongodbAdapter(db, {
    client,
  }),
  advanced: {
    database: {
      generateId: () => crypto.randomUUID(),
    },
  },
  emailAndPassword: {
    enabled: true,
  },
  user: {
    additionalFields: {
      role: {
        type: 'string',
        required: false,
        defaultValue: 'PASSENGER',
        input: false,
      },
      phone: {
        type: 'string',
        required: false,
        input: true,
      },
    },
  },
  trustedOrigins: [
    corsOrigin,
    'http://localhost:3000',
    'http://127.0.0.1:3000',
  ],
});
