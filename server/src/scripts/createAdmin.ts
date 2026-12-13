import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client.js';
import { RoleCode } from '../generated/prisma/enums.js';
import { hashPassword } from '../utils/password.js';

function promptSecret(prompt: string): Promise<string> {
  const input = process.stdin;
  if (!input.isTTY)
    return Promise.reject(new Error('Run this command from an interactive terminal.'));

  return new Promise((resolve, reject) => {
    const previousRawMode = input.isRaw;
    let password = '';
    process.stdout.write(prompt);
    input.setRawMode(true);
    input.resume();

    const finish = (error?: Error) => {
      input.setRawMode(previousRawMode ?? false);
      input.pause();
      input.off('data', onData);
      process.stdout.write('\n');
      if (error) reject(error);
      else resolve(password);
    };

    const onData = (chunk: Buffer) => {
      for (const character of chunk.toString('utf8')) {
        if (character === '\u0003') {
          finish(new Error('Password entry cancelled.'));
          return;
        }
        if (character === '\r' || character === '\n') {
          finish();
          return;
        }
        if (character === '\u007f' || character === '\b') password = password.slice(0, -1);
        else if (character >= ' ') password += character;
      }
    };
    input.on('data', onData);
  });
}

async function main(): Promise<void> {
  const email = process.argv[2]?.trim().toLowerCase();
  const displayName = process.argv[3]?.trim();
  if (!email || !displayName || !/^\S+@\S+\.\S+$/.test(email)) {
    throw new Error('Usage: npm run admin:create -- <email> <display-name>');
  }
  const password = await promptSecret('Initial password (12+ characters): ');
  if (password.length < 12 || password.length > 256)
    throw new Error('Password must be 12 to 256 characters.');
  if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL is required.');

  const prisma = new PrismaClient({
    adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
  });
  try {
    const passwordHash = await hashPassword(password);
    await prisma.user.create({
      data: {
        email,
        displayName,
        passwordHash,
        roles: { create: { role: { connect: { code: RoleCode.ADMIN } } } },
      },
    });
    process.stdout.write(`Administrator account created for ${email}.\n`);
  } finally {
    await prisma.$disconnect();
  }
}

void main().catch((error: unknown) => {
  process.stderr.write(
    `${error instanceof Error ? error.message : 'Administrator setup failed.'}\n`,
  );
  process.exitCode = 1;
});
