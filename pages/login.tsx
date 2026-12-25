import type { GetServerSideProps } from 'next';
import SignInButtons, { EnabledProvider } from '@/components/SignInButtons';
import PrimaryLayout from '@/layouts/PrimaryLayout';
import { enabledProviders } from '@/lib/auth';
import { RedirectToDashboard } from '@/lib/redirect';
import { Box, Heading } from '@chakra-ui/react';

const LoginPage = ({ providers }: { providers: EnabledProvider[] }) => {
  return (
    <PrimaryLayout>
      <RedirectToDashboard />
      <Box mt='32' textAlign='center'>
        <Heading fontWeight='black' as='h1'>
          Welcome back 👋
        </Heading>
        <SignInButtons providers={providers} label='Continue' />
      </Box>
    </PrimaryLayout>
  );
};

export default LoginPage;

export const getServerSideProps: GetServerSideProps = async () => ({
  props: { providers: enabledProviders },
});
