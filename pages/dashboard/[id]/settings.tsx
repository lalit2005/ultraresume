import DashboardLayout from '@/layouts/DashboardLayout';
import {
  Heading,
  Box,
  Button,
  useDisclosure,
  useToast,
} from '@chakra-ui/react';
import { Resume } from '@prisma/client';
import { useRouter } from 'next/router';
import useSWR from 'swr';
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalCloseButton,
} from '@chakra-ui/react';
import axios from 'axios';
import { useState } from 'react';

const Settings = () => {
  const router = useRouter();

  const { data } = useSWR<Resume>(
    router.isReady ? `/api/get/resume?id=${router.query.id}` : null,
  );

  const toast = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const { isOpen, onOpen, onClose } = useDisclosure();

  return (
    <DashboardLayout
      title='Settings'
      description={`Settings for ${data?.name} resume`}>
      <Box mt='5'>
        <Heading fontSize='lg' fontWeight='bold' color='red.500'>
          Danger Zone
        </Heading>
        <Box mt='5'>
          <Button onClick={onOpen} colorScheme='red'>
            Delete {data?.name}
          </Button>
        </Box>
        <Modal isOpen={isOpen} onClose={onClose}>
          <ModalOverlay />
          <ModalContent>
            <ModalHeader>
              Are you sure you want to delete it? <br /> This is irreversible
            </ModalHeader>
            <ModalCloseButton />
            <ModalBody>
              <Button
                isLoading={isLoading}
                onClick={() => {
                  setIsLoading(true);
                  axios
                    .post(`/api/delete/resume`, { id: data?.id })
                    .then(() => router.push('/dashboard'))
                    .catch(() => {
                      setIsLoading(false);
                      toast({
                        title: 'Could not delete resume',
                        status: 'error',
                      });
                    });
                }}
                colorScheme='red'
                size='md'
                mb='5'>
                Delete it anyways
              </Button>
            </ModalBody>
          </ModalContent>
        </Modal>
      </Box>
    </DashboardLayout>
  );
};

export default Settings;
