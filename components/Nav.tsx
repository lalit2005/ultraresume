import { Box, Button, Flex, Text } from '@chakra-ui/react';
import Link from 'next/link';
import { useSession } from 'next-auth/react';
import ProfileDropdown from './ProfileDropdown';

const Nav = () => {
  const { status } = useSession();

  return (
    <Flex as='nav' w='100vw' justifyContent='space-between' px='16' py='5'>
      <Box>
        <Link href='/'>
          <Text fontWeight='black' fontSize='xl' cursor='pointer'>
            Ultraresume
          </Text>
        </Link>
      </Box>
      <Flex justifyContent='space-between' alignItems='center'>
        {status === 'authenticated' ? (
          <ProfileDropdown />
        ) : (
          <>
            <Button
              as={Link}
              href='/login'
              colorScheme='cyan'
              variant='outline'
              mx='3'>
              Login
            </Button>
            <Button
              as={Link}
              href='/signup'
              colorScheme='blue'
              variant='solid'
              mx='3'>
              Sign up
            </Button>
          </>
        )}
      </Flex>
    </Flex>
  );
};

export default Nav;
