import Default from '@/components/templates/Default';
import NightOwl from '@/components/templates/NightOwl';
import type { PublicResume as Resume } from '@/lib/get-public-resume';

const PublicResume = ({ resume }: { resume: Resume }) => {
  const Template = resume.template === 'night-owl' ? NightOwl : Default;
  return (
    <Template
      {...resume}
      footerText={resume.footer_text}
      pfp={resume.profile_pic}
      skills={resume.skillSet}
    />
  );
};

export default PublicResume;
