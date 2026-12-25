import { Button, Stack, Text } from '@chakra-ui/react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/router';
import { FaGithub, FaGoogle } from 'react-icons/fa';

export interface EnabledProvider {
  id: string;
  name: string;
}

const styles: Record<
  string,
  { icon: React.ReactElement; colorScheme: string }
> = {
  google: { icon: <FaGoogle />, colorScheme: 'red' },
  github: { icon: <FaGithub />, colorScheme: 'gray' },
};

const SignInButtons = ({
  providers,
  label,
}: {
  providers: EnabledProvider[];
  label: string;
}) => {
  const { error } = useRouter().query;

  return (
    <Stack mt='10' align='center' spacing='4'>
      {error && (
        <Text color='red.500' role='alert'>
          Sign in failed. Please try again.
        </Text>
      )}
      {providers.length === 0 && (
        <Text>Sign in is not configured on this server yet.</Text>
      )}
      {providers.map(({ id, name }) => (
        <Button
          key={id}
          colorScheme={styles[id]?.colorScheme}
          leftIcon={styles[id]?.icon}
          onClick={() => signIn(id, { callbackUrl: '/dashboard' })}>
          {label} with {name}
        </Button>
      ))}
    </Stack>
  );
};

export default SignInButtons;
