import PublicResume from '@/components/PublicResume';
import {
  getPublicResumeProps,
  PublicResume as Resume,
} from '@/lib/get-public-resume';
import { useLightMode } from '@/lib/use-light-mode';
import { Box, Button, ButtonGroup, useToast } from '@chakra-ui/react';
import type { GetStaticPaths } from 'next';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useCallback, useEffect, useRef, useState } from 'react';
import { FaFilePdf, FaQrcode } from 'react-icons/fa';

const Page = (resume: Resume) => {
  useLightMode();
  const router = useRouter();
  const toast = useToast();
  const resumeRef = useRef<HTMLDivElement>(null);
  const autoDownloaded = useRef(false);
  const [isDownloading, setIsDownloading] = useState(false);

  const downloadPdf = useCallback(async () => {
    setIsDownloading(true);
    try {
      const html2pdf = (await import('html2pdf.js')).default;
      await html2pdf()
        .set({
          margin: [20, 10],
          filename: `${resume.name}-Resume.pdf`,
          html2canvas: { useCORS: true },
        })
        .from(resumeRef.current!)
        .save();
    } catch (error) {
      console.error(error);
      toast({ title: 'Could not create the PDF', status: 'error' });
    } finally {
      setIsDownloading(false);
    }
  }, [resume.name, toast]);

  // "Download resume" in the dashboard links here with ?download=1
  useEffect(() => {
    if (router.query.download !== '1' || autoDownloaded.current) return;
    autoDownloaded.current = true;
    downloadPdf();
  }, [router.query.download, downloadPdf]);

  return (
    <div>
      <Head>
        <title>{`${resume.name} - Resume`}</title>
        <meta name='description' content={resume.description} key='desc' />
      </Head>
      <Box maxW='4xl' mx='auto' mt='16'>
        <ButtonGroup>
          <Button
            shadow='md'
            colorScheme='messenger'
            my='10'
            size='sm'
            leftIcon={<FaFilePdf />}
            isLoading={isDownloading}
            onClick={downloadPdf}>
            Download as PDF
          </Button>
          <Button
            as={Link}
            href={`/qr/${resume.publicId}`}
            shadow='md'
            colorScheme='twitter'
            my='10'
            size='sm'
            leftIcon={<FaQrcode />}>
            View QR Code
          </Button>
        </ButtonGroup>
        <Box ref={resumeRef} userSelect='none' className='resume'>
          <PublicResume resume={resume} />
        </Box>
      </Box>
    </div>
  );
};

export default Page;

export const getStaticProps = getPublicResumeProps;

export const getStaticPaths: GetStaticPaths = () => ({
  paths: [],
  fallback: 'blocking',
});
