import Nav from '@/components/Nav';
import { Box } from '@chakra-ui/react';
import type { PropsWithChildren } from 'react';

const PrimaryLayout = (props: PropsWithChildren) => {
  return (
    <Box>
      <Nav />
      <Box>
        <Box mb='32'>{props.children}</Box>
      </Box>
    </Box>
  );
};

export default PrimaryLayout;
