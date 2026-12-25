import requireSession from '@/lib/require-session';
import { prisma } from '@/utils/prisma';

export default requireSession('GET', async (_req, res, user) => {
  const resumes = await prisma.resume.findMany({
    where: { createdBy: user.id },
    orderBy: { updatedAt: 'desc' },
  });
  res.json(resumes);
});
