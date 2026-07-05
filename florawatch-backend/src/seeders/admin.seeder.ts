import { connectDatabase, disconnectDatabase } from '../config/database';
import { env } from '../config/env';
import { Admin } from '../models/admin.model';
import { logger } from '../utils/logger';

async function seedAdmin(): Promise<void> {
  await connectDatabase();

  const existing = await Admin.findOne({ email: env.seedAdmin.email.toLowerCase() });

  if (existing) {
    logger.info(`Admin already exists: ${existing.email}. Skipping seed.`);
  } else {
    const admin = await Admin.create({
      name: env.seedAdmin.name,
      email: env.seedAdmin.email.toLowerCase(),
      password: env.seedAdmin.password,
    });
    logger.info(`Admin created: ${admin.email}`);
    logger.info(`Default password: ${env.seedAdmin.password} (change this after first login)`);
  }

  await disconnectDatabase();
  process.exit(0);
}

seedAdmin().catch((error) => {
  logger.error(`Admin seeding failed: ${(error as Error).message}`);
  process.exit(1);
});
