import {
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  Box,
  MenuDivider,
  Tooltip,
  useColorModeValue,
} from '@chakra-ui/react';
import { Avatar, Text } from '@chakra-ui/react';
import { signOut, useSession } from 'next-auth/react';

const ProfileDropdown = () => {
  const { data } = useSession();
  const user = data?.user;

  return (
    <div>
      <Menu>
        <Tooltip label={user?.name}>
          <MenuButton>
            <Avatar size='sm' name={user?.name} src={user?.image} />
          </MenuButton>
        </Tooltip>
        <MenuList
          p='3'
          shadow='2xl'
          bg={useColorModeValue('white', 'gray.900')}>
          <MenuItem>
            <Box>
              <Text>Signed in as {user?.name}</Text>
              <Text opacity={0.8} fontSize='sm'>
                {user?.email}
              </Text>
            </Box>
          </MenuItem>
          <MenuItem
            as='a'
            href='https://github.com/lalit2005/ultraresume'
            target='_blank'
            rel='noopener noreferrer'>
            View on GitHub
          </MenuItem>
          <MenuItem
            as='a'
            href='https://twitter.com/lalitcodes'
            target='_blank'
            rel='noopener noreferrer'>
            Made by Lalit
          </MenuItem>
          <MenuDivider />
          <MenuItem
            onClick={() => {
              signOut();
            }}>
            <Text color='red'>Logout</Text>
          </MenuItem>
        </MenuList>
      </Menu>
    </div>
  );
};

export default ProfileDropdown;
