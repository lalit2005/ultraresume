import requireSession from '@/lib/require-session';
import { prisma } from '@/utils/prisma';

export default requireSession('GET', async (req, res, user) => {
  const resume = await prisma.resume.findFirst({
    where: { id: String(req.query.id ?? ''), createdBy: user.id },
  });
  if (!resume) {
    res.status(404).json({ status: 404, message: 'Resume not found' });
    return;
  }
  res.json(resume);
});
