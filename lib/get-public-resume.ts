import type { GetStaticProps } from 'next';
import { prisma } from '@/utils/prisma';

const findPublicResume = (publicId: string) =>
  prisma.resume.findUnique({
    where: { publicId },
    // Explicit list: the internal id and the owner's user id must not leak
    select: {
      publicId: true,
      name: true,
      email: true,
      skillSet: true,
      about: true,
      description: true,
      profile_pic: true,
      footer_text: true,
      location: true,
      template: true,
      socialLinks: true,
      experience1Title: true,
      experience1Description: true,
      experience2Title: true,
      experience2Description: true,
      experience3Title: true,
      experience3Description: true,
      education1Title: true,
      education1Description: true,
    },
  });

export type PublicResume = NonNullable<
  Awaited<ReturnType<typeof findPublicResume>>
>;

export const getPublicResumeProps: GetStaticProps<PublicResume> = async ({
  params,
}) => {
  const resume = await findPublicResume(params?.id as string);
  if (!resume) return { notFound: true, revalidate: 10 };
  return { props: resume, revalidate: 10 };
};
