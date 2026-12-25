import { PrismaClient } from '@prisma/client';
import { PrismaLibSQL } from '@prisma/adapter-libsql';

declare global {
   
  var prisma: PrismaClient | undefined;
}

const createPrisma = () =>
  new PrismaClient({
    adapter: new PrismaLibSQL({
      url: process.env.TURSO_DATABASE_URL || 'file:./local.db',
      authToken: process.env.TURSO_AUTH_TOKEN,
    }),
  });

export const prisma = global.prisma || createPrisma();

if (process.env.NODE_ENV !== 'production') global.prisma = prisma;
