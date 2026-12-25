import requireSession from '@/lib/require-session';
import updateResumeSchema from '@/lib/update-resume-schema';
import { prisma } from '@/utils/prisma';

export default requireSession('POST', async (req, res, user) => {
  const parsed = updateResumeSchema.safeParse(req.body);
  if (!parsed.success) {
    const { path, message } = parsed.error.issues[0];
    res
      .status(400)
      .json({ status: 400, message: `${path.join('.')}: ${message}` });
    return;
  }

  const where = { id: String(req.body.id ?? ''), createdBy: user.id };
  const { count } = await prisma.resume.updateMany({
    where,
    data: parsed.data,
  });
  if (count === 0) {
    res.status(404).json({ status: 404, message: 'Resume not found' });
    return;
  }
  res.json(await prisma.resume.findFirst({ where }));
});
