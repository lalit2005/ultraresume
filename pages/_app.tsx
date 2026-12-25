import { ChakraProvider } from '@chakra-ui/react';
import '@fontsource-variable/inter';

import theme from '../theme';
import { AppProps } from 'next/app';
import Head from 'next/head';
import { SWRConfig } from 'swr';
import { SessionProvider } from 'next-auth/react';

function Ultraresume({
  Component,
  pageProps: { session, ...pageProps },
}: AppProps) {
  return (
    <ChakraProvider resetCSS theme={theme}>
      <SessionProvider session={session}>
        <SWRConfig
          value={{
            fetcher: async (url) => {
              const res = await fetch(url);
              if (!res.ok) throw new Error(`${url} failed: ${res.status}`);
              return res.json();
            },
          }}>
          <Head>
            <title>Ultraresume</title>
            <meta
              name='description'
              content='Build beautiful resumes in seconds with a few clicks'
            />
            <meta
              name='viewport'
              content='width=device-width, initial-scale=1'
            />
          </Head>
          <Component {...pageProps} />
        </SWRConfig>
      </SessionProvider>
    </ChakraProvider>
  );
}

export default Ultraresume;
