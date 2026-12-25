import { DarkModeSwitch } from '@/components/DarkModeSwitch';
import Nav from '@/components/Nav';
import ProtectedRoute from '@/lib/ProtectedRoute';
import newResumeSchema from '@/lib/new-resume-schema';
import {
  Box,
  Button,
  Heading,
  Input,
  Table,
  FormControl,
  FormLabel,
  FormErrorMessage,
  TableContainer,
  Tbody,
  Td,
  Text,
  Th,
  Thead,
  Tr,
  useColorModeValue,
  useDisclosure,
  useToast,
} from '@chakra-ui/react';
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
} from '@chakra-ui/react';
import { Resume } from '@prisma/client';
import { FaPlusSquare } from 'react-icons/fa';
import useSWR from 'swr';
import { useForm } from 'react-hook-form';
import { NewResumeSchema } from '@/types';
import { zodResolver } from '@hookform/resolvers/zod';
import axios from 'axios';
import { formatRelative } from 'date-fns';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/router';
import Empty from '@/components/Empty';

const Dashboard = () => {
  const { status } = useSession();
  const { data, mutate } = useSWR<Resume[]>(
    status === 'authenticated' ? '/api/get/all-resumes' : null,
  );
  const { isOpen, onOpen, onClose } = useDisclosure();

  const router = useRouter();
  const {
    handleSubmit,
    register,
    formState: { errors, isSubmitting },
  } = useForm<NewResumeSchema>({
    resolver: zodResolver(newResumeSchema),
  });

  const toast = useToast();
  const rowHoverBg = useColorModeValue('gray.100', 'gray.700');

  return (
    <ProtectedRoute>
      <Box>
        <Nav />
        <DarkModeSwitch />
        <Box maxW='5xl' mx='auto' w='full' mt='10'>
          <Heading as='h1' size='2xl' fontWeight='black'>
            Dashboard
          </Heading>
          <Text mt='2'>
            You can view, edit and manage all your resumes here
          </Text>
          <Box mt='10'>
            <Box my='5' mb='10'>
              <Button
                onClick={onOpen}
                variant='solid'
                colorScheme='blue'
                leftIcon={<FaPlusSquare />}>
                Create new resume
              </Button>
            </Box>
            <TableContainer>
              <Table variant='simple'>
                <Thead>
                  <Tr>
                    <Th>Resume</Th>
                    <Th>Description</Th>
                    <Th>Updated at</Th>
                  </Tr>
                </Thead>
                <Tbody>
                  {data && data.length == 0 && (
                    <Tr>
                      <Td colSpan={3}>
                        <Box mt='10' mb='4'>
                          <Empty minimizeFactor={5} />
                        </Box>
                        You haven&apos;t created any resumes yet! Create one
                        from above button
                      </Td>
                    </Tr>
                  )}
                  {data &&
                    data.length > 0 &&
                    data?.map((resume) => {
                      return (
                        <Tr
                          key={resume.id}
                          cursor='pointer'
                          onClick={() => {
                            router.push(`/dashboard/${resume.id}/overview`);
                          }}
                          _hover={{
                            bgColor: rowHoverBg,
                          }}>
                          <Td>{resume.name}</Td>
                          <Td>{resume.description}</Td>
                          <Td>
                            {formatRelative(
                              new Date(resume.updatedAt),
                              new Date(),
                            ).replace(/^./, (str) => str.toUpperCase())}
                          </Td>
                        </Tr>
                      );
                    })}
                </Tbody>
              </Table>
            </TableContainer>
          </Box>
        </Box>
      </Box>
      <Modal isOpen={isOpen} onClose={onClose}>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Create new resume</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <form
              onSubmit={handleSubmit(async (values) => {
                try {
                  const { data: resume } = await axios.post<Resume>(
                    '/api/create/resume',
                    values,
                  );
                  mutate([resume, ...(data ?? [])], { revalidate: false });
                  router.push(`/dashboard/${resume.id}/overview`);
                  toast({
                    title: 'Your resume is created now 🎉',
                    description:
                      'You can just edit the pre generated resume according to your needs. You can choose a diff theme too!',
                    status: 'success',
                  });
                } catch {
                  toast({ title: 'Could not create resume', status: 'error' });
                }
              })}>
              <FormControl isInvalid={!!errors.name}>
                <FormLabel htmlFor='name'>Name of the resume</FormLabel>
                <Input id='name' type='text' {...register('name')} />
                <FormErrorMessage>{errors.name?.message}</FormErrorMessage>
              </FormControl>
              <FormControl mt='4' isInvalid={!!errors.description}>
                <FormLabel htmlFor='desc'>Description</FormLabel>
                <Input id='desc' type='text' {...register('description')} />
                <FormErrorMessage>
                  {errors.description?.message}
                </FormErrorMessage>
              </FormControl>
              <ModalFooter my='5'>
                <Button colorScheme='blue' mr={3} onClick={onClose}>
                  Close
                </Button>
                <Button isLoading={isSubmitting} type='submit' variant='ghost'>
                  Create {'->'}
                </Button>
              </ModalFooter>
            </form>
          </ModalBody>
        </ModalContent>
      </Modal>
    </ProtectedRoute>
  );
};

export default Dashboard;
