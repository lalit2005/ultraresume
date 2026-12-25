import type { NextApiHandler } from 'next';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth';
import { ApiRoute, User } from '@/types';

export default function requireSession(
  method: 'GET' | 'POST',
  apiRoute: ApiRoute,
): NextApiHandler {
  return async function handler(req, res) {
    const session = await getServerSession(req, res, authOptions);
    if (!session?.user) {
      res.status(401).json({ status: 401, message: 'Unauthorized' });
      return;
    }
    if (req.method !== method) {
      res.setHeader('Allow', method);
      res.status(405).json({ status: 405, message: 'Method not allowed' });
      return;
    }
    await apiRoute(req, res, session.user as User);
  };
}
