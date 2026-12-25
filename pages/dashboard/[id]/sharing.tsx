import DashboardLayout from '@/layouts/DashboardLayout';
import {
  Box,
  Icon,
  SimpleGrid,
  Text,
  useColorModeValue,
  useToast,
} from '@chakra-ui/react';
import { Resume } from '@prisma/client';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { FaLink, FaQrcode, FaRegFilePdf } from 'react-icons/fa';
import useSWR from 'swr';
import { getBaseUrl } from '@/lib/base-url';

const Sharing = () => {
  const router = useRouter();

  const { data } = useSWR<Resume>(
    router.isReady ? `/api/get/resume?id=${router.query.id}` : null,
  );

  const toast = useToast();
  const cardBg = useColorModeValue('', 'gray.900');

  return (
    <DashboardLayout
      title='Sharing'
      description='Share your resume and let the world know about it'>
      <SimpleGrid columns={3} gap={5}>
        <Box
          as={Link}
          href={data ? `/qr/${data.publicId}` : '#'}
          bg={cardBg}
          textAlign='center'
          py='5'
          rounded='lg'
          shadow='lg'
          _hover={{ shadow: '2xl' }}>
          <Box>
            <Icon as={FaQrcode} w='10' h='10' />
          </Box>
          <Text fontWeight='bold' fontSize='xl'>
            Share with QR code
          </Text>
        </Box>
        <Box
          cursor='pointer'
          onClick={async () => {
            if (!data) return;
            await window.navigator.clipboard.writeText(
              `${getBaseUrl()}/p/${data?.publicId}`,
            );
            toast({
              title: 'Successfully copied URL to clipboard',
              description: 'You can share this code with anyone now ✌️',
            });
          }}
          textAlign='center'
          bg={cardBg}
          py='5'
          rounded='lg'
          shadow='lg'
          _hover={{ shadow: '2xl' }}>
          <Box>
            <Icon as={FaLink} w='10' h='10' />
          </Box>
          <Text fontWeight='bold' fontSize='xl'>
            Share with link
          </Text>
        </Box>
        <Box
          as={Link}
          href={data ? `/p/${data.publicId}` : '#'}
          bg={cardBg}
          textAlign='center'
          py='5'
          rounded='lg'
          shadow='lg'
          _hover={{ shadow: '2xl' }}>
          <Box>
            <Icon as={FaRegFilePdf} w='10' h='10' />
          </Box>
          <Text fontWeight='bold' fontSize='xl'>
            Download PDF and share
          </Text>
        </Box>
      </SimpleGrid>
    </DashboardLayout>
  );
};

export default Sharing;
