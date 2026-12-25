import { getPublicResumeProps, PublicResume } from '@/lib/get-public-resume';
import { useLightMode } from '@/lib/use-light-mode';
import { Box, Heading } from '@chakra-ui/react';
import type { GetStaticPaths } from 'next';
import dynamic from 'next/dynamic';

// The QR library needs the DOM
const QrCode = dynamic(() => import('@/components/QRCode'), { ssr: false });

const Page = ({ name, publicId, profile_pic }: PublicResume) => {
  useLightMode();

  return (
    <Box maxW='80' mx='auto'>
      <Heading fontSize='4xl' mt='20' fontWeight='black'>
        {name}
      </Heading>
      <QrCode image={profile_pic} path={`/p/${publicId}`} />
    </Box>
  );
};

export default Page;

export const getStaticProps = getPublicResumeProps;

export const getStaticPaths: GetStaticPaths = () => ({
  paths: [],
  fallback: 'blocking',
});
