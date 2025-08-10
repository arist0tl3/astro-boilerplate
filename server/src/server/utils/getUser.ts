import { verifyAuthToken } from '../../models/AuthToken/model';

async function getUser(authHeader: string) {
  const token = authHeader?.replace('Bearer ', '');

  if (!token) {
    return null;
  }

  try {
    const userId = await verifyAuthToken(token);
    return userId ? { _id: userId } : null;
  } catch (error) {
    throw new Error('Invalid token');
  }
}

export default getUser;
