import { z } from 'zod';

const short = z.string().max(300).nullish();
const long = z.string().max(20_000).nullish();

// Unknown keys (id, createdBy, publicId...) are stripped, so they can't be set.
const updateResumeSchema = z.object({
  name: z.string().min(1).max(100).optional(),
  email: z.string().max(300).optional(),
  description: z.string().max(300).optional(),
  template: z.enum(['default', 'night-owl']).optional(),
  profile_pic: z.string().max(2_000).nullish(),
  location: short,
  about: long,
  skillSet: long,
  socialLinks: long,
  footer_text: long,
  experience1Title: short,
  experience1Description: long,
  experience2Title: short,
  experience2Description: long,
  experience3Title: short,
  experience3Description: long,
  education1Title: short,
  education1Description: long,
});

export default updateResumeSchema;
