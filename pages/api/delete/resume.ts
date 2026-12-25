import requireSession from '@/lib/require-session';
import { prisma } from '@/utils/prisma';

export default requireSession('POST', async (req, res, user) => {
  const id = String(req.body?.id ?? '');
  const { count } = await prisma.resume.deleteMany({
    where: { id, createdBy: user.id },
  });
  if (count === 0) {
    res.status(404).json({ status: 404, message: 'Resume not found' });
    return;
  }
  res.json({ id });
});
