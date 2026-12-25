import type { GetServerSideProps } from 'next';
import SignInButtons, { EnabledProvider } from '@/components/SignInButtons';
import PrimaryLayout from '@/layouts/PrimaryLayout';
import { enabledProviders } from '@/lib/auth';
import { RedirectToDashboard } from '@/lib/redirect';
import { Box, Heading, Text } from '@chakra-ui/react';

const SignupPage = ({ providers }: { providers: EnabledProvider[] }) => {
  return (
    <PrimaryLayout>
      <RedirectToDashboard />
      <Box mt='32' textAlign='center'>
        <Heading fontWeight='black' as='h1'>
          Get started. <br />
          <Text
            as='span'
            display='block'
            bgGradient='linear(to-r, #40c9ff, #e81cff)'
            bgClip='text'
            fontWeight='extrabold'>
            Create your first resume
          </Text>
        </Heading>
        <SignInButtons providers={providers} label='Sign up' />
      </Box>
    </PrimaryLayout>
  );
};

export default SignupPage;

export const getServerSideProps: GetServerSideProps = async () => ({
  props: { providers: enabledProviders },
});
