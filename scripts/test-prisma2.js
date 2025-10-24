(async () => {
  try {
    const gen = require('../app/generated/prisma');
    const PrismaClient = gen.getPrismaClient ? gen.getPrismaClient() : gen.PrismaClient || gen.Prisma;
    // Try to instantiate the client
    const prisma = new (gen.getPrismaClient ? gen.getPrismaClient().constructor : gen.PrismaClient)();
    const users = await prisma.user.findMany();
    console.log('users count', users.length);
    await prisma.$disconnect();
  } catch (e) {
    console.error('ERROR', e);
    process.exitCode = 1;
  }
})();