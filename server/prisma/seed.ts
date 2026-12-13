import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../src/generated/prisma/client.js';
import { RoleCode } from '../src/generated/prisma/enums.js';

const connectionString = process.env.DATABASE_URL;
if (!connectionString) throw new Error('DATABASE_URL is required to seed the database.');

const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString }) });

try {
  await prisma.role.upsert({
    where: { code: RoleCode.ADMIN },
    update: {},
    create: { code: RoleCode.ADMIN, name: 'Administrator' },
  });
  await prisma.role.upsert({
    where: { code: RoleCode.EDITOR },
    update: {},
    create: { code: RoleCode.EDITOR, name: 'Content editor' },
  });
} finally {
  await prisma.$disconnect();
}
