import dotenv from 'dotenv';

dotenv.config();

function required(key: string, fallback?: string): string {
  const value = process.env[key] ?? fallback;
  if (value === undefined || value === '') {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
}

export const env = {
  nodeEnv: process.env.NODE_ENV ?? 'development',
  port: Number(process.env.PORT ?? 5000),
  corsOrigin: process.env.CORS_ORIGIN ?? '*',

  mongoUri: required('MONGO_URI'),

  jwtSecret: required('JWT_SECRET'),
  jwtExpiresIn: process.env.JWT_EXPIRES_IN ?? '1d',

  deviceApiKey: required('DEVICE_API_KEY'),

  seedAdmin: {
    name: process.env.SEED_ADMIN_NAME ?? 'Admin',
    email: required('SEED_ADMIN_EMAIL', 'admin@florawatch.io'),
    password: required('SEED_ADMIN_PASSWORD', 'ChangeMe123!'),
  },

  isProduction: process.env.NODE_ENV === 'production',
};
