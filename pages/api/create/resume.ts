import { nanoid } from 'nanoid';
import newResumeSchema from '@/lib/new-resume-schema';
import requireSession from '@/lib/require-session';
import { prisma } from '@/utils/prisma';

export default requireSession('POST', async (req, res, user) => {
  const parsed = newResumeSchema.safeParse(req.body);
  if (!parsed.success) {
    res
      .status(400)
      .json({ status: 400, message: parsed.error.issues[0].message });
    return;
  }

  const resume = await prisma.resume.create({
    data: {
      name: parsed.data.name,
      description: parsed.data.description,
      profile_pic: user.image,
      createdBy: user.id,
      skillSet: 'nextjs, tailwindcss, prisma, vercel, remix, github actions',
      about:
        'A technical leader with eight years of experience designing, planning, and implementing internal and external APIs at scale.',
      template: 'default',
      email: user.email || '',
      location: 'Bangalore, India',
      publicId: nanoid(10),
    },
  });

  res.json(resume);
});
