(async () => {
  const prisma = require('../lib/prisma').default;
  try {
    const users = await prisma.user.findMany();
    console.log('users count', users.length);
  } catch (e) {
    console.error('ERROR', e);
    process.exitCode = 1;
  } finally {
    await prisma.$disconnect();
  }
})();