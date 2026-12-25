import type { NextAuthOptions } from 'next-auth';
import GitHubProvider from 'next-auth/providers/github';
import GoogleProvider from 'next-auth/providers/google';
import { PrismaAdapter } from '@next-auth/prisma-adapter';
import { prisma } from '@/utils/prisma';

const {
  GOOGLE_CLIENT_ID,
  GOOGLE_CLIENT_SECRET,
  GITHUB_CLIENT_ID,
  GITHUB_CLIENT_SECRET,
} = process.env;

const providers: NextAuthOptions['providers'] = [];

// `allowDangerousEmailAccountLinking` is only safe because both providers below
// are restricted to emails that the provider itself has verified.

if (GOOGLE_CLIENT_ID && GOOGLE_CLIENT_SECRET) {
  providers.push(
    GoogleProvider({
      clientId: GOOGLE_CLIENT_ID,
      clientSecret: GOOGLE_CLIENT_SECRET,
      allowDangerousEmailAccountLinking: true, // see the signIn callback
    }),
  );
}

if (GITHUB_CLIENT_ID && GITHUB_CLIENT_SECRET) {
  providers.push(
    GitHubProvider({
      clientId: GITHUB_CLIENT_ID,
      clientSecret: GITHUB_CLIENT_SECRET,
      allowDangerousEmailAccountLinking: true,
      userinfo: {
        url: 'https://api.github.com/user',
        async request({ client, tokens }) {
          const profile = await client.userinfo(tokens.access_token!);
          const res = await fetch('https://api.github.com/user/emails', {
            headers: { Authorization: `token ${tokens.access_token}` },
          });
          const emails: {
            email: string;
            primary: boolean;
            verified: boolean;
          }[] = res.ok ? await res.json() : [];
          // Never fall back to an unverified address
          profile.email = emails.find((e) => e.primary && e.verified)?.email;
          return profile;
        },
      },
      profile(profile) {
        return {
          id: profile.id.toString(),
          name: profile.name || profile.login,
          gh_username: profile.login,
          email: profile.email ?? null,
          image: profile.avatar_url,
        };
      },
    }),
  );
}

export const enabledProviders = providers.map(({ id, name }) => ({ id, name }));

export const authOptions: NextAuthOptions = {
  providers,
  secret: process.env.NEXTAUTH_SECRET,
  pages: {
    signIn: `/login`,
    verifyRequest: `/login`,
    error: `/login`,
  },
  adapter: PrismaAdapter(prisma),
  callbacks: {
    signIn: ({ account, profile }) =>
      account?.provider !== 'google' ||
      (profile as { email_verified?: boolean })?.email_verified === true,
    session: ({ session, user }) => ({
      ...session,
      user: { ...session.user, id: user.id },
    }),
  },
};
